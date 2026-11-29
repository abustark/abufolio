import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{i as t}from"./gsap-vendor-BD5eMdxI.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./three-vendor-_n7RYzda.js";import{k as c}from"./motion-vendor-CC4Vg0yI.js";var l=e(t(),1),u=c(),d=`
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
`,f=`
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
`;function p({paletteConfig:e,theme:t,pointerRef:s}){let c=(0,l.useRef)(null),p=(0,l.useRef)(null),m=(0,l.useRef)(null),h=(0,l.useRef)(null),g=(0,l.useRef)(null),_=(0,l.useRef)(null),{size:v}=o(),y=v.width<768,b=t===`light`?e.light:e.dark,{positions:x,seeds:S}=(0,l.useMemo)(()=>{let e=1064,t=new Float32Array(e*3),n=new Float32Array(e),r=0;for(let e=0;e<38;e++)for(let i=0;i<28;i++){let a=r*3;t[a]=(e-19)*.46,t[a+1]=-2.1,t[a+2]=(i-14)*.44,n[r]=(e*37+i*17)%100/100,r++}return{positions:t,seeds:n}},[]),C=(0,l.useMemo)(()=>({uTime:{value:0},uPointer:{value:new a(0,0)},uColorA:{value:new r(b.accent)},uColorB:{value:new r(b.cool)},uOpacity:{value:t===`light`?.62:.88}}),[]);return(0,l.useEffect)(()=>{C.uColorA.value.set(b.accent),C.uColorB.value.set(b.cool),C.uOpacity.value=t===`light`?.62:.88},[b.accent,b.cool,t,C]),i((e,t)=>{let r=Math.min(t,.05);C.uTime.value+=r,C.uPointer.value.lerp(new a(s.current.x,s.current.y),.08);let i=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),o=Math.min(1,Math.max(0,window.scrollY/i));if(c.current&&(c.current.position.y=n.lerp(c.current.position.y,-o*.85,.06),c.current.rotation.y=n.lerp(c.current.rotation.y,s.current.x*.22+o*.55,.06),c.current.rotation.x=n.lerp(c.current.rotation.x,s.current.y*.12,.06)),p.current){let e=y?0:2.35,t=y?.72-o*.9:.35-o*.4,r=y?.96:1.05;p.current.position.x=n.lerp(p.current.position.x,e,.08),p.current.position.y=n.lerp(p.current.position.y,t,.08),p.current.scale.setScalar(n.lerp(p.current.scale.x,r,.08))}m.current&&(m.current.rotation.y+=r*.28,m.current.rotation.x=Math.sin(e.clock.elapsedTime*.45)*.32),h.current&&(h.current.rotation.y-=r*.45,h.current.rotation.z+=r*.25),g.current&&(g.current.rotation.z-=r*.2,g.current.rotation.x=1.05+s.current.y*.24),_.current&&(_.current.rotation.z+=r*.3,_.current.rotation.y=.55+s.current.x*.28)}),(0,u.jsxs)(`group`,{ref:c,children:[(0,u.jsxs)(`points`,{rotation:[.16,0,0],children:[(0,u.jsxs)(`bufferGeometry`,{children:[(0,u.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[x,3]}),(0,u.jsx)(`bufferAttribute`,{attach:`attributes-aSeed`,args:[S,1]})]}),(0,u.jsx)(`shaderMaterial`,{vertexShader:d,fragmentShader:f,uniforms:C,transparent:!0,depthWrite:!1,blending:t===`light`?1:2})]}),(0,u.jsxs)(`group`,{ref:p,position:[y?0:2.35,y?.72:.35,-1.6],children:[(0,u.jsxs)(`mesh`,{ref:m,children:[(0,u.jsx)(`icosahedronGeometry`,{args:[1.55,2]}),(0,u.jsx)(`meshBasicMaterial`,{color:b.accent,wireframe:!0,transparent:!0,opacity:t===`light`?.32:.44})]}),(0,u.jsxs)(`mesh`,{ref:h,children:[(0,u.jsx)(`octahedronGeometry`,{args:[.78,0]}),(0,u.jsx)(`meshBasicMaterial`,{color:b.cool,wireframe:!0,transparent:!0,opacity:t===`light`?.42:.58})]}),(0,u.jsxs)(`mesh`,{ref:g,children:[(0,u.jsx)(`torusGeometry`,{args:[2.35,.022,10,64]}),(0,u.jsx)(`meshBasicMaterial`,{color:b.cool,transparent:!0,opacity:t===`light`?.42:.62})]}),(0,u.jsxs)(`mesh`,{ref:_,children:[(0,u.jsx)(`torusGeometry`,{args:[1.92,.016,10,56]}),(0,u.jsx)(`meshBasicMaterial`,{color:b.accent,transparent:!0,opacity:t===`light`?.34:.48})]})]})]})}function m({paletteConfig:e,theme:t,pointerRef:n,isVisible:r}){return(0,u.jsx)(s,{dpr:[1,1.25],frameloop:r?`always`:`demand`,camera:{position:[0,1.3,7.2],fov:50,near:.1,far:45},gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`},className:`h-full w-full pointer-events-none`,"aria-label":`Interactive 3D data signal lattice responding to pointer, touch, and scroll`,role:`img`,children:(0,u.jsx)(p,{paletteConfig:e,theme:t,pointerRef:n})})}export{m as default};