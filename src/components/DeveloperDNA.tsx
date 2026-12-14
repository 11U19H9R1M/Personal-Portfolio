import type React from 'react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { useReducedMotion } from 'framer-motion';
function DNAOrbit({ pointer, reduced }: { pointer: React.MutableRefObject<THREE.Vector2>; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const specks = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const points = new Float32Array(84 * 3);
    for (let i = 0; i < 84; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.45 + Math.random() * 1.25;
      points[i * 3] = Math.cos(angle) * radius;
      points[i * 3 + 1] = Math.sin(angle) * radius;
      points[i * 3 + 2] = (Math.random() - .5) * 1.1;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
    return geometry;
  }, []);
  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.current.x * .2, 4, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -.12 + pointer.current.y * .16, 4, delta);
    group.current.rotation.z += delta * .018;
  });
  return <group ref={group}>
    <mesh rotation={[.28, .2, .05]}><torusGeometry args={[2.04, .006, 6, 180]}/><meshBasicMaterial color="#59d9ca" transparent opacity={.48}/></mesh>
    <mesh rotation={[1.13, .1, .54]}><torusGeometry args={[1.73, .005, 6, 180]}/><meshBasicMaterial color="#7085e7" transparent opacity={.36}/></mesh>
    <mesh rotation={[.68, .45, 1.22]}><torusGeometry args={[1.43, .004, 6, 180]}/><meshBasicMaterial color="#91d9c7" transparent opacity={.28}/></mesh>
    <points geometry={specks}><pointsMaterial color="#8bead9" size={.025} transparent opacity={.62} sizeAttenuation depthWrite={false}/></points>
  </group>;
}

function DeveloperDNA() {
  const reduced = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const pointer = useRef(new THREE.Vector2());
  const wordRef = useRef<HTMLDivElement>(null);
  const words = ['THINK', 'BUILD', 'SOLVE', 'EVOLVE'];
  useEffect(() => {
    if (reduced || !wordRef.current) return;
    const node = wordRef.current;
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: .35 });
    words.forEach((_, index) => {
      timeline.to(node, { opacity: 0, filter: 'blur(14px)', scale: .88, duration: .38, ease: 'power2.in', onComplete: () => setWordIndex((index + 1) % words.length) });
      timeline.to(node, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1.65, ease: 'power3.out' });
    });
    return () => { timeline.kill(); };
  }, [reduced]);
  useLayoutEffect(() => {
    if (reduced || !wordRef.current) return;
    const chars = wordRef.current.querySelectorAll<HTMLElement>('.dna-letter');
    gsap.fromTo(chars, { yPercent: 45, rotateX: -65, opacity: 0, filter: 'blur(8px)' }, { yPercent: 0, rotateX: 0, opacity: 1, filter: 'blur(0px)', duration: .72, stagger: .045, ease: 'power3.out', overwrite: true });
  }, [wordIndex, reduced]);
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.set((event.clientX - bounds.left) / bounds.width * 2 - 1, -((event.clientY - bounds.top) / bounds.height * 2 - 1));
  };
  const orbitalLines = ['CURIOSITY / ENGINEERING / THINK / BUILD /', 'SOFTWARE / BACKEND / APPLIED AI / LOGIC /', 'INTELLIGENCE / CREATIVITY / SYSTEMS / DEVELOPMENT /'];
  return <div className="developer-dna" aria-label="Developer DNA: think, build, solve, evolve" onPointerMove={onPointerMove} onPointerLeave={() => pointer.current.set(0, 0)}>
    <Canvas className="dna-canvas" dpr={[1, 1.5]} camera={{ position: [0, 0, 7.2], fov: 42 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} aria-hidden="true"><DNAOrbit pointer={pointer} reduced={Boolean(reduced)}/></Canvas>
    <svg className="dna-type-orbits" viewBox="0 0 600 600" aria-hidden="true"><defs><path id="dna-path-outer" d="M 300,300 m -258,0 a 258,258 0 1,1 516,0 a 258,258 0 1,1 -516,0"/><path id="dna-path-middle" d="M 300,300 m -218,0 a 218,218 0 1,0 436,0 a 218,218 0 1,0 -436,0"/><path id="dna-path-inner" d="M 300,300 m -180,0 a 180,180 0 1,1 360,0 a 180,180 0 1,1 -360,0"/></defs><g className="dna-orbit-text dna-text-outer"><text><textPath href="#dna-path-outer" startOffset="0%">{orbitalLines[0].repeat(4)}</textPath></text></g><g className="dna-orbit-text dna-text-middle"><text><textPath href="#dna-path-middle" startOffset="0%">{orbitalLines[1].repeat(4)}</textPath></text></g><g className="dna-orbit-text dna-text-inner"><text><textPath href="#dna-path-inner" startOffset="0%">{orbitalLines[2].repeat(4)}</textPath></text></g></svg>
    <div className="dna-center"><div className="dna-word" ref={wordRef} aria-live="off">{words[wordIndex].split('').map((letter,index)=><span className="dna-letter" key={`${wordIndex}-${index}`}>{letter}</span>)}<i>.</i></div><span className="dna-rule"/><small>DEVELOPER DNA</small></div>
    <span className="dna-caption">LOGIC · CREATIVITY · INTELLIGENCE</span>
  </div>;
}
export default DeveloperDNA;