import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { SauceProduct } from "@/data/sauces";
import {
  createLabelTextures,
  createLidKnurlBump,
  createSauceInteriorTextures,
} from "./jarTextures";

interface SauceJarModelProps {
  sauce: SauceProduct;
}

function buildOuterGlassGeometry(): THREE.LatheGeometry {
  // Artisanal wide-mouth gourmet condiment jar profile (Y from -1.25 to +1.22)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.24),
    new THREE.Vector2(0.74, -1.24),
    new THREE.Vector2(0.86, -1.2),
    new THREE.Vector2(0.94, -1.1),
    new THREE.Vector2(0.96, -0.94),
    new THREE.Vector2(0.96, 0.56),
    new THREE.Vector2(0.94, 0.72),
    new THREE.Vector2(0.84, 0.88),
    new THREE.Vector2(0.76, 0.96),
    new THREE.Vector2(0.76, 1.15),
    new THREE.Vector2(0.79, 1.18),
    new THREE.Vector2(0.74, 1.22),
    new THREE.Vector2(0.68, 1.22),
  ];
  const geo = new THREE.LatheGeometry(pts, 72);
  geo.computeVertexNormals();
  return geo;
}

function buildSauceCoreGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.08),
    new THREE.Vector2(0.78, -1.08),
    new THREE.Vector2(0.87, -0.96),
    new THREE.Vector2(0.885, 0.54),
    new THREE.Vector2(0.86, 0.67),
    new THREE.Vector2(0.79, 0.76),
    new THREE.Vector2(0.0, 0.75),
  ];
  const geo = new THREE.LatheGeometry(pts, 64);
  geo.computeVertexNormals();
  return geo;
}

function buildThickBaseGeometry(): THREE.CylinderGeometry {
  return new THREE.CylinderGeometry(0.86, 0.8, 0.14, 56);
}

export function SauceJarModel({ sauce }: SauceJarModelProps) {
  const outerGlassGeo = useMemo(() => buildOuterGlassGeometry(), []);
  const sauceCoreGeo = useMemo(() => buildSauceCoreGeometry(), []);
  const thickBaseGeo = useMemo(() => buildThickBaseGeometry(), []);
  const lidBump = useMemo(() => createLidKnurlBump(), []);

  const labelTextures = useMemo(() => createLabelTextures(sauce), [sauce]);
  const sauceTextures = useMemo(() => createSauceInteriorTextures(sauce), [sauce]);

  useEffect(() => {
    return () => {
      labelTextures.dispose();
      sauceTextures.dispose();
    };
  }, [labelTextures, sauceTextures]);

  useEffect(() => {
    return () => {
      outerGlassGeo.dispose();
      sauceCoreGeo.dispose();
      thickBaseGeo.dispose();
      lidBump.dispose();
    };
  }, [outerGlassGeo, sauceCoreGeo, thickBaseGeo, lidBump]);

  // Suspended 3D crisp flakes resting on the top oil meniscus for close-up realism
  const surfaceFlakes = useMemo(() => {
    const flakes: Array<{
      pos: [number, number, number];
      rot: [number, number, number];
      scale: [number, number, number];
      color: string;
    }> = [];
    const palette = ["#8f1600", "#ff5900", "#f4c468", "#2d0c04", "#c92b02"];
    for (let i = 0; i < 36; i++) {
      const angle = i * 2.39996;
      const radius = 0.12 + Math.sqrt(i / 36) * 0.62;
      flakes.push({
        pos: [Math.cos(angle) * radius, 0.765 + (i % 3) * 0.008, Math.sin(angle) * radius],
        rot: [(i % 5) * 0.2, angle, (i % 4) * 0.25],
        scale: [0.06 + (i % 3) * 0.025, 0.018, 0.04 + (i % 4) * 0.015],
        color: palette[i % palette.length] ?? "#ff5900",
      });
    }
    return flakes;
  }, []);

  return (
    <group name="braise-sauce-jar">
      {/* Heavy optical glass base core for bottom refractive glow */}
      <mesh geometry={thickBaseGeo} position={[0, -1.15, 0]}>
        <meshPhysicalMaterial
          color={sauce.visuals.oilColor}
          roughness={0.08}
          metalness={0.05}
          transmission={0.62}
          ior={1.52}
          thickness={0.7}
          envMapIntensity={1.9}
        />
      </mesh>

      {/* Sculpted condiment filling with high-res chili crisp texture */}
      <mesh geometry={sauceCoreGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={sauceTextures.map}
          bumpMap={sauceTextures.bumpMap}
          bumpScale={0.032}
          roughness={0.22}
          metalness={0.04}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
          emissive={sauce.visuals.sauceDeepColor}
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Glossy glowing chili oil meniscus on top of the sauce */}
      <mesh position={[0, 0.762, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.78, 48]} />
        <meshPhysicalMaterial
          color={sauce.visuals.oilColor}
          emissive={sauce.visuals.accentHex}
          emissiveIntensity={0.28}
          roughness={0.06}
          metalness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </mesh>

      {/* 3D toasted sesame & chili flakes suspended in top oil surface */}
      {surfaceFlakes.map((f, idx) => (
        <mesh key={idx} position={f.pos} rotation={f.rot} scale={f.scale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={f.color} roughness={0.35} metalness={0.05} />
        </mesh>
      ))}

      {/* Photorealistic outer glass shell with physical refraction & studio reflections */}
      <mesh geometry={outerGlassGeo} renderOrder={2}>
        <meshPhysicalMaterial
          color="#fff7f0"
          transparent
          opacity={0.34}
          roughness={0.05}
          metalness={0.04}
          ior={1.52}
          reflectivity={1}
          clearcoat={1}
          clearcoatRoughness={0.03}
          envMapIntensity={2.6}
          depthWrite={false}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Crisp rim glass reflection highlight cylinder for bright vertical specularity */}
      <mesh position={[0, -0.18, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.965, 0.965, 1.56, 64, 1, true]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.1}
          roughness={0.03}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.02}
          envMapIntensity={3.1}
          depthWrite={false}
        />
      </mesh>

      {/* Wrap-around luxury cotton-paper label (268 deg wrap so back reveals glowing oil) */}
      <mesh position={[0, -0.2, 0]} rotation={[0, -Math.PI * 0.74, 0]} renderOrder={4}>
        <cylinderGeometry args={[0.972, 0.972, 1.18, 72, 1, true, 0, Math.PI * 1.48]} />
        <meshStandardMaterial
          map={labelTextures.map}
          roughnessMap={labelTextures.roughnessMap}
          roughness={0.78}
          metalness={0.08}
        />
      </mesh>

      {/* Anodized fiery-orange tamper collar ring beneath the cap */}
      <mesh position={[0, 1.02, 0]}>
        <cylinderGeometry args={[0.795, 0.795, 0.065, 64]} />
        <meshStandardMaterial
          color={sauce.visuals.accentHex}
          emissive={sauce.visuals.accentHex}
          emissiveIntensity={0.3}
          roughness={0.28}
          metalness={0.62}
        />
      </mesh>

      {/* Matte-black knurled metal twist-off lid */}
      <group position={[0, 1.18, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.815, 0.822, 0.27, 72]} />
          <meshStandardMaterial
            color="#151312"
            bumpMap={lidBump}
            bumpScale={0.018}
            roughness={0.42}
            metalness={0.72}
            envMapIntensity={1.6}
          />
        </mesh>
        {/* Beveled top rim of the lid */}
        <mesh position={[0, 0.138, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.77, 0.036, 16, 64]} />
          <meshStandardMaterial color="#1b1817" roughness={0.3} metalness={0.82} />
        </mesh>
        {/* Subtle recessed embossed top disc */}
        <mesh position={[0, 0.145, 0]}>
          <cylinderGeometry args={[0.72, 0.74, 0.025, 56]} />
          <meshStandardMaterial color="#110f0e" roughness={0.34} metalness={0.78} />
        </mesh>
      </group>
    </group>
  );
}