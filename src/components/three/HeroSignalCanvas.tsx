import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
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
    float waveA = sin(pos.x * 0.42 + uTime * 0.75) * cos(pos.z * 0.36 + uTime * 0.55);
    float waveB = sin((pos.x + pos.z) * 0.25 - uTime * 0.45) * 0.5;

    vec2 pWorld = vec2(uPointer.x * 7.5, -uPointer.y * 4.5);
    float dist = distance(pos.xz, pWorld);
    float ripple = exp(-dist * 0.28) * sin(dist * 1.4 - uTime * 3.0) * 0.9;

    float elevation = waveA * 0.65 + waveB + ripple;
    pos.y += elevation;

    vElevation = elevation;
    vSeed = aSeed;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (18.0 + aSeed * 10.0) * (1.0 / -mvPosition.z);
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
    float alpha = smoothstep(0.5, 0.05, d) * uOpacity;
    float mixFactor = clamp((vElevation + 1.1) * 0.48 + vSeed * 0.25, 0.0, 1.0);
    vec3 color = mix(uColorB, uColorA, mixFactor);
    gl_FragColor = vec4(color, alpha);
}
`;

function DataSignalField({ paletteConfig, theme, pointerRef }: Omit<SceneProps, 'isVisible'>) {
    const groupRef = useRef<THREE.Group>(null);
    const coreRef = useRef<THREE.Mesh>(null);
    const outerRingRef = useRef<THREE.Mesh>(null);
    const innerRingRef = useRef<THREE.Mesh>(null);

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
                pos[i3] = (ix - cols / 2) * 0.44;
                pos[i3 + 1] = -2.0;
                pos[i3 + 2] = (iz - rows / 2) * 0.42;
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
            uOpacity: { value: theme === 'light' ? 0.55 : 0.78 },
        }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    useEffect(() => {
        uniforms.uColorA.value.set(colors.accent);
        uniforms.uColorB.value.set(colors.cool);
        uniforms.uOpacity.value = theme === 'light' ? 0.55 : 0.78;
    }, [colors.accent, colors.cool, theme, uniforms]);

    useFrame((state, delta) => {
        uniforms.uTime.value += Math.min(delta, 0.05);
        uniforms.uPointer.value.lerp(new THREE.Vector2(pointerRef.current.x, pointerRef.current.y), 0.08);

        if (groupRef.current) {
            const scrollFactor = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
            groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -scrollFactor * 1.15, 0.08);
            groupRef.current.rotation.y = THREE.MathUtils.lerp(
                groupRef.current.rotation.y,
                pointerRef.current.x * 0.14,
                0.06,
            );
            groupRef.current.rotation.x = THREE.MathUtils.lerp(
                groupRef.current.rotation.x,
                pointerRef.current.y * 0.08,
                0.06,
            );
        }

        if (coreRef.current) {
            coreRef.current.rotation.y += delta * 0.22;
            coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.25;
        }
        if (outerRingRef.current) {
            outerRingRef.current.rotation.z -= delta * 0.16;
            outerRingRef.current.rotation.x = 1.1 + pointerRef.current.y * 0.18;
        }
        if (innerRingRef.current) {
            innerRingRef.current.rotation.z += delta * 0.24;
            innerRingRef.current.rotation.y = 0.6 + pointerRef.current.x * 0.22;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Full-bleed shader-driven Data Signal Terrain */}
            <points rotation={[0.14, 0, 0]}>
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

            {/* Procedural ML Signal Core Lattice positioned cleanly in the right/center stage */}
            <group position={[2.6, 0.45, -1.8]}>
                <mesh ref={coreRef}>
                    <icosahedronGeometry args={[1.45, 2]} />
                    <meshBasicMaterial
                        color={colors.accent}
                        wireframe
                        transparent
                        opacity={theme === 'light' ? 0.24 : 0.32}
                    />
                </mesh>

                <mesh ref={outerRingRef}>
                    <torusGeometry args={[2.25, 0.015, 10, 64]} />
                    <meshBasicMaterial
                        color={colors.cool}
                        transparent
                        opacity={theme === 'light' ? 0.32 : 0.45}
                    />
                </mesh>

                <mesh ref={innerRingRef}>
                    <torusGeometry args={[1.85, 0.012, 10, 56]} />
                    <meshBasicMaterial
                        color={colors.accent}
                        transparent
                        opacity={theme === 'light' ? 0.22 : 0.35}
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
            camera={{ position: [0, 1.4, 7.6], fov: 48, near: 0.1, far: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="h-full w-full pointer-events-none"
            aria-label="Interactive 3D data signal lattice responding to pointer movement and theme palette"
            role="img"
        >
            <DataSignalField paletteConfig={paletteConfig} theme={theme} pointerRef={pointerRef} />
        </Canvas>
    );
}
