import {
  Component,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { computeJarChoreography, type SauceProduct } from "@/data/sauces";
import { AtmosphereEffects, type SceneRuntimeState } from "./AtmosphereEffects";
import { SauceJarModel } from "./SauceJarModel";

interface SauceStageProps {
  sauce: SauceProduct;
  theme: "dark" | "light";
  scrollProgressRef: MutableRefObject<number>;
  onSelectSauceId?: (id: SauceProduct["id"]) => void;
}

interface StageContentProps {
  sauce: SauceProduct;
  theme: "dark" | "light";
  scrollProgressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  onReady: () => void;
}

const DAMP_RATE = 5.5;
const AUTO_SPIN_SPEED = 0.28;

function StageContent({ sauce, theme, scrollProgressRef, pointerRef, onReady }: StageContentProps) {
  const jarGroupRef = useRef<THREE.Group>(null);
  const hasNotifiedRef = useRef(false);

  const runtimeRef = useRef<SceneRuntimeState>({
    spiceSpread: 1,
    lightIntensity: 1.2,
    steamIntensity: 0.7,
    jarX: 0,
    jarY: -0.24,
    jarScale: 0.74,
    elapsed: 0,
  });

  const smoothRef = useRef({
    x: 0,
    y: -0.24,
    rotX: 0.06,
    rotY: 0,
    rotZ: 0,
    scale: 0.74,
    spinAccum: 0,
  });

  useFrame((_, rawDelta) => {
    if (!hasNotifiedRef.current) {
      hasNotifiedRef.current = true;
      onReady();
    }

    const dt = Math.min(rawDelta, 0.05);
    const rt = runtimeRef.current;
    rt.elapsed += dt;

    const choreo = computeJarChoreography(scrollProgressRef.current);
    const damp = 1 - Math.exp(-DAMP_RATE * dt);
    const sm = smoothRef.current;

    sm.spinAccum += dt * AUTO_SPIN_SPEED;

    // Blend scroll choreography with responsive viewport scaling and subtle pointer tilt
    const isCompact = typeof window !== "undefined" && window.innerWidth < 768;
    const targetX = isCompact ? choreo.x * 0.1 : choreo.x;
    const targetY = (isCompact ? choreo.y - 0.34 : choreo.y) + Math.sin(rt.elapsed * 1.15) * 0.045;
    const targetScale = (isCompact ? 0.48 : 0.75) * choreo.scale;

    sm.x += (targetX - sm.x) * damp;
    sm.y += (targetY - sm.y) * damp;
    sm.rotX += (choreo.rotX + pointerRef.current.y * 0.16 - sm.rotX) * damp;
    sm.rotY += (choreo.rotY + sm.spinAccum + pointerRef.current.x * 0.38 - sm.rotY) * damp;
    sm.rotZ += (choreo.rotZ - sm.rotZ) * damp;
    sm.scale += (targetScale - sm.scale) * damp;

    rt.jarX = sm.x;
    rt.jarY = sm.y;
    rt.jarScale = sm.scale;
    rt.spiceSpread += (choreo.spiceSpread - rt.spiceSpread) * damp;
    rt.lightIntensity += (choreo.lightIntensity - rt.lightIntensity) * damp;
    rt.steamIntensity += (choreo.steamIntensity - rt.steamIntensity) * damp;

    if (jarGroupRef.current) {
      jarGroupRef.current.position.set(sm.x, sm.y, 0);
      jarGroupRef.current.rotation.set(sm.rotX, sm.rotY, sm.rotZ);
      jarGroupRef.current.scale.setScalar(sm.scale);
    }
  });

  return (
    <>
      <AtmosphereEffects rimColor={sauce.visuals.rimLightHex} theme={theme} runtimeRef={runtimeRef} />
      <group ref={jarGroupRef}>
        <SauceJarModel sauce={sauce} />
      </group>
    </>
  );
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
          Aperçu 3D indisponible sur cet appareil.
        </div>
      );
    }
    return this.props.children;
  }
}

declare global {
  interface Window {
    __jarScene?: {
      getScrollProgress: () => number;
      setScrollProgress: (p: number) => void;
      setSauce: (id: SauceProduct["id"]) => void;
    };
  }
}

export function SauceStage({ sauce, theme, scrollProgressRef, onSelectSauceId }: SauceStageProps) {
  const [ready, setReady] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    window.__jarScene = {
      getScrollProgress: () => scrollProgressRef.current,
      setScrollProgress: (p: number) => {
        scrollProgressRef.current = Math.max(0, Math.min(1, p));
      },
      setSauce: (id) => {
        onSelectSauceId?.(id);
      },
    };
    return () => {
      delete window.__jarScene;
    };
  }, [scrollProgressRef, onSelectSauceId]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 h-screen w-screen"
      data-scene-ready={ready ? "true" : undefined}
      aria-hidden="true"
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.18, 6.8], fov: 35, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.14,
          }}
        >
          <StageContent
            sauce={sauce}
            theme={theme}
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            onReady={() => setReady(true)}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}