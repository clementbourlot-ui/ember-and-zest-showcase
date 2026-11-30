import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { createSteamTexture } from "./jarTextures";

export interface SceneRuntimeState {
  spiceSpread: number;
  lightIntensity: number;
  steamIntensity: number;
  jarX: number;
  jarY: number;
  elapsed: number;
}

interface AtmosphereEffectsProps {
  rimColor: string;
  runtimeRef: MutableRefObject<SceneRuntimeState>;
}

const SPICE_COUNT = 96;
const STEAM_COUNT = 16;

interface SpiceDatum {
  radius: number;
  height: number;
  angle: number;
  speed: number;
  bobSpeed: number;
  bobAmp: number;
  scale: [number, number, number];
  spin: [number, number, number];
  colorHex: string;
}

interface SteamDatum {
  phase: number;
  speed: number;
  driftX: number;
  driftZ: number;
  baseScale: number;
  rotSpeed: number;
}

export function AtmosphereEffects({ rimColor, runtimeRef }: AtmosphereEffectsProps) {
  const spiceMeshRef = useRef<THREE.InstancedMesh>(null);
  const steamGroupRef = useRef<THREE.Group>(null);
  const orbitLightRef = useRef<THREE.PointLight>(null);
  const keyLightRef = useRef<THREE.SpotLight>(null);

  const steamTex = useMemo(() => createSteamTexture(), []);
  useEffect(() => () => steamTex.dispose(), [steamTex]);

  const spiceData = useMemo<SpiceDatum[]>(() => {
    const palette = ["#ff5500", "#c81d00", "#f7c76e", "#ff8a1f", "#3a1508", "#ff3b00"];
    const items: SpiceDatum[] = [];
    for (let i = 0; i < SPICE_COUNT; i++) {
      const t = i / SPICE_COUNT;
      const golden = i * 2.399963;
      const isEmber = i % 6 === 0;
      items.push({
        radius: 1.45 + (i % 7) * 0.24 + (isEmber ? 0.35 : 0),
        height: -1.45 + t * 3.1,
        angle: golden,
        speed: (i % 2 === 0 ? 1 : -1) * (0.12 + (i % 5) * 0.045),
        bobSpeed: 0.7 + (i % 4) * 0.25,
        bobAmp: 0.08 + (i % 3) * 0.05,
        scale: isEmber
          ? [0.028, 0.028, 0.028]
          : [0.045 + (i % 3) * 0.024, 0.014 + (i % 2) * 0.009, 0.032 + (i % 4) * 0.012],
        spin: [(i % 5) * 0.6, (i % 3) * 0.8, (i % 4) * 0.5],
        colorHex: palette[i % palette.length] ?? "#ff5500",
      });
    }
    return items;
  }, []);

  const steamData = useMemo<SteamDatum[]>(() => {
    const items: SteamDatum[] = [];
    for (let i = 0; i < STEAM_COUNT; i++) {
      items.push({
        phase: i / STEAM_COUNT,
        speed: 0.14 + (i % 4) * 0.028,
        driftX: ((i % 5) - 2) * 0.18,
        driftZ: (((i * 3) % 5) - 2) * 0.14,
        baseScale: 0.75 + (i % 4) * 0.28,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.15,
      });
    }
    return items;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = spiceMeshRef.current;
    if (!mesh) return;
    const color = new THREE.Color();
    for (let i = 0; i < spiceData.length; i++) {
      const d = spiceData[i];
      if (!d) continue;
      color.set(d.colorHex);
      mesh.setColorAt(i, color);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [spiceData]);

  useFrame(({ camera }) => {
    const rt = runtimeRef.current;
    const t = rt.elapsed;

    // Animate dynamic rim point light orbiting gently behind the glass jar
    if (orbitLightRef.current) {
      const a = t * 0.45;
      orbitLightRef.current.position.set(
        rt.jarX + Math.cos(a) * 2.9,
        rt.jarY + 0.45 + Math.sin(a * 0.7) * 0.5,
        -1.6 + Math.sin(a) * 1.1,
      );
      orbitLightRef.current.intensity = 18 * rt.lightIntensity;
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = 34 * rt.lightIntensity;
    }

    // Animate orbiting 3D spice flecks & ember motes
    const mesh = spiceMeshRef.current;
    if (mesh) {
      const spread = rt.spiceSpread;
      for (let i = 0; i < spiceData.length; i++) {
        const d = spiceData[i];
        if (!d) continue;
        const ang = d.angle + t * d.speed;
        const r = d.radius * spread;
        dummy.position.set(
          rt.jarX + Math.cos(ang) * r,
          rt.jarY + d.height + Math.sin(t * d.bobSpeed + i) * d.bobAmp,
          Math.sin(ang) * r * 0.72,
        );
        dummy.rotation.set(
          d.spin[0] + t * 0.45,
          d.spin[1] + t * 0.65,
          d.spin[2] + t * 0.35,
        );
        dummy.scale.set(d.scale[0], d.scale[1], d.scale[2]);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // Animate subtle rising steam wisps above the jar shoulder
    const steamGroup = steamGroupRef.current;
    if (steamGroup) {
      const children = steamGroup.children;
      for (let i = 0; i < children.length; i++) {
        const child = children[i] as THREE.Mesh | undefined;
        const d = steamData[i];
        if (!child || !d) continue;
        const life = (d.phase + t * d.speed) % 1;
        const curl = Math.sin(life * Math.PI * 2 + i) * 0.22;
        child.position.set(
          rt.jarX + d.driftX * life + curl,
          rt.jarY + 1.05 + life * 2.25,
          d.driftZ * life - 0.12,
        );
        child.quaternion.copy(camera.quaternion);
        child.rotateZ(t * d.rotSpeed + i);
        const scale = d.baseScale * (0.45 + life * 1.45);
        child.scale.set(scale, scale, 1);
        const mat = child.material as THREE.MeshBasicMaterial;
        const fade = Math.sin(life * Math.PI);
        mat.opacity = fade * fade * 0.2 * rt.steamIntensity;
      }
    }
  });

  return (
    <>
      {/* Visibility floor + warm studio key lighting */}
      <ambientLight intensity={0.42} color="#ffd7bf" />
      <hemisphereLight args={["#ffefe2", "#1a0a05", 0.55]} />

      <spotLight
        ref={keyLightRef}
        position={[-3.6, 5.2, 4.8]}
        angle={0.48}
        penumbra={0.85}
        intensity={34}
        color="#fff4ea"
      />

      {/* Dynamic fiery orange rim light that orbits behind the glass */}
      <pointLight ref={orbitLightRef} position={[2.8, 0.5, -1.8]} intensity={20} distance={11} color={rimColor} />

      {/* Subtle warm under-glow illuminating the thick optical glass base */}
      <pointLight position={[0, -2.5, 1.5]} intensity={8} distance={7} color="#ff5a00" />

      {/* Local Lightformer studio softbox environment (no external CDN fetch) */}
      <Environment resolution={256} frames={1}>
        {/* Tall crisp vertical key reflector for authentic bottle glass highlight stripe */}
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#fffaf5"
          position={[-4.8, 0.6, 4.2]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[1.1, 10, 1]}
        />
        {/* Secondary slim specular accent strip on right glass edge */}
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#ff6b1a"
          position={[4.6, 0.2, 1.8]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[0.85, 9, 1]}
        />
        {/* Warm ember rim panel behind jar */}
        <Lightformer
          form="ring"
          intensity={3.2}
          color="#ff4d00"
          position={[0.5, 0.4, -5.2]}
          scale={[5.5, 5.5, 1]}
        />
        {/* Soft overhead studio box sculpting the matte black metal lid */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffe9d6"
          position={[0, 6.2, 1.2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
        />
        {/* Subtle low copper bounce for the glass punt */}
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#d94a00"
          position={[0, -4.8, 2.2]}
          rotation={[-Math.PI / 2.2, 0, 0]}
          scale={[5, 4, 1]}
        />
      </Environment>

      {/* 3D Floating Spice Particles (InstancedMesh) */}
      <instancedMesh ref={spiceMeshRef} args={[undefined, undefined, SPICE_COUNT]} frustumCulled={false}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.38} metalness={0.14} />
      </instancedMesh>

      {/* Subtle Rising Steam Wisps */}
      <group ref={steamGroupRef}>
        {steamData.map((_, i) => (
          <mesh key={i} renderOrder={6}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              map={steamTex}
              transparent
              opacity={0.14}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}