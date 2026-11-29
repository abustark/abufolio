import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { PaletteConfig, ThemeMode } from '../../data/portfolio';

interface SceneProps {
    paletteConfig: PaletteConfig;
    theme: ThemeMode;
    pointerRef: React.MutableRefObject<{ x: number; y: number }>;
    isVisible: boolean;
}

const VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
attribute float aSeed;
varying float vElevation;
varying float vSeed;

void main() {
    vec3 pos = position;
    float waveA = sin(pos.x * 0.48 + uTime * 0.85) * cos(pos.z * 0.40 + uTime * 0.62);
    float waveB = sin((pos.x + pos.z) * 0.28 - uTime * 0.5) * 0.55;

    vec2 pWorld = vec2(uPointer.x * 7.5, -uPointer.y * 4.5);
    float dist = distance(pos.xz, pWorld);
    float ripple = exp(-dist * 0.24) * sin(dist * 1.6 - uTime * 3.2) * 1.15;

    float elevation = waveA * 0.72 + waveB + ripple;
    pos.y += elevation;

    vElevation = elevation;
    vSeed = aSeed;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (20.0 + aSeed * 12.0) * (1.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
}
`;

const FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
varying float vElevation;
varying float vSeed;

void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.04, d) * uOpacity;
    float mixFactor = clamp((vElevation + 1.1) * 0.48 + vSeed * 0.25, 0.0, 1.0);
    vec3 color = mix(uColorB, uColorA, mixFactor);
    gl_FragColor = vec4(color, alpha);
}
`;

function SpatialDataField({ paletteConfig, theme, pointerRef }: Omit<SceneProps, 'isVisible'>) {
    const groupRef = useRef<THREE.Group>(null);
    const latticeRef = useRef<THREE.Group>(null);
    const coreRef = useRef<THREE.Mesh>(null);
    const innerCoreRef = useRef<THREE.Mesh>(null);
    const outerRingRef = useRef<THREE.Mesh>(null);
    const innerRingRef = useRef<THREE.Mesh>(null);
    const { size } = useThree();

    const isMobile = size.width < 768;
    const colors = theme === 'light' ? paletteConfig.light : paletteConfig.dark;

    const { positions, seeds } = useMemo(() => {
        const cols = 38;
        const rows = 28;
        const count = cols * rows;
        const pos = new Float32Array(count * 3);
        const s = new Float32Array(count);
        let idx = 0;
        for (let ix = 0; ix < cols; ix++) {
            for (let iz = 0; iz < rows; iz++) {
                const i3 = idx * 3;
                pos[i3] = (ix - cols / 2) * 0.46;
                pos[i3 + 1] = -2.1;
                pos[i3 + 2] = (iz - rows / 2) * 0.44;
                s[idx] = ((ix * 37 + iz * 17) % 100) / 100;
                idx++;
            }
        }
        return { positions: pos, seeds: s };
    }, []);

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uPointer: { value: new THREE.Vector2(0, 0) },
            uColorA: { value: new THREE.Color(colors.accent) },
            uColorB: { value: new THREE.Color(colors.cool) },
            uOpacity: { value: theme === 'light' ? 0.62 : 0.88 },
        }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    useEffect(() => {
        uniforms.uColorA.value.set(colors.accent);
        uniforms.uColorB.value.set(colors.cool);
        uniforms.uOpacity.value = theme === 'light' ? 0.62 : 0.88;
    }, [colors.accent, colors.cool, theme, uniforms]);

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        uniforms.uTime.value += dt;
        uniforms.uPointer.value.lerp(new THREE.Vector2(pointerRef.current.x, pointerRef.current.y), 0.08);

        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

        if (groupRef.current) {
            groupRef.current.position.y = THREE.MathUtils.lerp(
                groupRef.current.position.y,
                -scrollRatio * 0.85,
                0.06,
            );
            groupRef.current.rotation.y = THREE.MathUtils.lerp(
                groupRef.current.rotation.y,
                pointerRef.current.x * 0.22 + scrollRatio * 0.55,
                0.06,
            );
            groupRef.current.rotation.x = THREE.MathUtils.lerp(
                groupRef.current.rotation.x,
                pointerRef.current.y * 0.12,
                0.06,
            );
        }

        if (latticeRef.current) {
            const targetX = isMobile ? 0.0 : 2.35;
            const targetY = isMobile ? 0.72 - scrollRatio * 0.9 : 0.35 - scrollRatio * 0.4;
            const targetScale = isMobile ? 0.96 : 1.05;
            latticeRef.current.position.x = THREE.MathUtils.lerp(latticeRef.current.position.x, targetX, 0.08);
            latticeRef.current.position.y = THREE.MathUtils.lerp(latticeRef.current.position.y, targetY, 0.08);
            latticeRef.current.scale.setScalar(THREE.MathUtils.lerp(latticeRef.current.scale.x, targetScale, 0.08));
        }

        if (coreRef.current) {
            coreRef.current.rotation.y += dt * 0.28;
            coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.32;
        }
        if (innerCoreRef.current) {
            innerCoreRef.current.rotation.y -= dt * 0.45;
            innerCoreRef.current.rotation.z += dt * 0.25;
        }
        if (outerRingRef.current) {
            outerRingRef.current.rotation.z -= dt * 0.2;
            outerRingRef.current.rotation.x = 1.05 + pointerRef.current.y * 0.24;
        }
        if (innerRingRef.current) {
            innerRingRef.current.rotation.z += dt * 0.3;
            innerRingRef.current.rotation.y = 0.55 + pointerRef.current.x * 0.28;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Full-bleed shader-driven 3D Data Signal Terrain */}
            <points rotation={[0.16, 0, 0]}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                    <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
                </bufferGeometry>
                <shaderMaterial
                    vertexShader={VERTEX_SHADER}
                    fragmentShader={FRAGMENT_SHADER}
                    uniforms={uniforms}
                    transparent
                    depthWrite={false}
                    blending={theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending}
                />
            </points>

            {/* Dual-core 3D Lattice & Orbital Rings (centered visibly on Mobile & staged right on Desktop) */}
            <group ref={latticeRef} position={[isMobile ? 0 : 2.35, isMobile ? 0.72 : 0.35, -1.6]}>
                <mesh ref={coreRef}>
                    <icosahedronGeometry args={[1.55, 2]} />
                    <meshBasicMaterial
                        color={colors.accent}
                        wireframe
                        transparent
                        opacity={theme === 'light' ? 0.32 : 0.44}
                    />
                </mesh>

                <mesh ref={innerCoreRef}>
                    <octahedronGeometry args={[0.78, 0]} />
                    <meshBasicMaterial
                        color={colors.cool}
                        wireframe
                        transparent
                        opacity={theme === 'light' ? 0.42 : 0.58}
                    />
                </mesh>

                <mesh ref={outerRingRef}>
                    <torusGeometry args={[2.35, 0.022, 10, 64]} />
                    <meshBasicMaterial
                        color={colors.cool}
                        transparent
                        opacity={theme === 'light' ? 0.42 : 0.62}
                    />
                </mesh>

                <mesh ref={innerRingRef}>
                    <torusGeometry args={[1.92, 0.016, 10, 56]} />
                    <meshBasicMaterial
                        color={colors.accent}
                        transparent
                        opacity={theme === 'light' ? 0.34 : 0.48}
                    />
                </mesh>
            </group>
        </group>
    );
}

export default function HeroSignalCanvas({ paletteConfig, theme, pointerRef, isVisible }: SceneProps) {
    return (
        <Canvas
            dpr={[1, 1.25]}
            frameloop={isVisible ? 'always' : 'demand'}
            camera={{ position: [0, 1.3, 7.2], fov: 50, near: 0.1, far: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="h-full w-full pointer-events-none"
            aria-label="Interactive 3D data signal lattice responding to pointer, touch, and scroll"
            role="img"
        >
            <SpatialDataField paletteConfig={paletteConfig} theme={theme} pointerRef={pointerRef} />
        </Canvas>
    );
}
