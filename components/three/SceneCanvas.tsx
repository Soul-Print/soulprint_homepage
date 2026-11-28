"use client";

import {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { StudioLighting } from "@/components/three/StudioLighting";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.warn("3D Canvas fallback triggered:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Smoothly frames the camera on intro and whenever targetDistance changes.
 */
function CameraFramingRig({
  targetDistance,
  reducedMotion,
}: {
  targetDistance: number;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const hasIntroDone = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      camera.position.set(0, 0.35, targetDistance);
      camera.lookAt(0, 0, 0);
      hasIntroDone.current = true;
    }
  }, [camera, targetDistance, reducedMotion]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const currentLen = camera.position.length();
    if (!hasIntroDone.current) {
      hasIntroDone.current = true;
    }
    const nextLen = THREE.MathUtils.damp(currentLen, targetDistance, 4.2, delta);
    if (Math.abs(nextLen - currentLen) > 0.001 && currentLen > 0.01) {
      camera.position.setLength(nextLen);
    }
  });

  return null;
}

interface SceneCanvasProps {
  children: ReactNode;
  fallback: ReactNode;
  ariaLabel: string;
  cameraDistance?: number;
  autoRotate?: boolean;
  allowZoom?: boolean;
  frameloop?: "always" | "demand";
  showContactShadows?: boolean;
  shadowY?: number;
  className?: string;
  onUserInteract?: () => void;
}

export function SceneCanvas({
  children,
  fallback,
  ariaLabel,
  cameraDistance = 3.2,
  autoRotate = true,
  allowZoom = false,
  frameloop = "always",
  showContactShadows = true,
  shadowY = -1.25,
  className,
  onUserInteract,
}: SceneCanvasProps) {
  const reducedMotion = useReducedMotionSafe();
  const [userInteracting, setUserInteracting] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <div className={cn("h-full w-full", className)}>{fallback}</div>;
  }

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div
        role="img"
        aria-label={ariaLabel}
        className={cn("relative h-full w-full touch-pan-y select-none", className)}
        onPointerDown={() => {
          setUserInteracting(true);
          onUserInteract?.();
        }}
        onPointerUp={() => setUserInteracting(false)}
      >
        <Canvas
          shadows
          dpr={[1, 1.75]}
          frameloop={reducedMotion ? "demand" : frameloop}
          camera={{
            position: [0.35, 0.45, cameraDistance + 0.55],
            fov: 38,
            near: 0.1,
            far: 50,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            // Transparent canvas so milk page background shows through
            gl.setClearColor(0x000000, 0);
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener("webglcontextlost", handleLost, {
              once: true,
            });
          }}
        >
          <Suspense fallback={null}>
            <StudioLighting
              showContactShadows={showContactShadows}
              shadowY={shadowY}
            />
            <CameraFramingRig
              targetDistance={cameraDistance}
              reducedMotion={reducedMotion}
            />
            {children}
            <OrbitControls
              enablePan={false}
              enableZoom={allowZoom}
              minDistance={2.2}
              maxDistance={5.0}
              enableDamping
              dampingFactor={0.07}
              minPolarAngle={Math.PI * 0.25}
              maxPolarAngle={Math.PI * 0.72}
              autoRotate={autoRotate && !reducedMotion && !userInteracting}
              autoRotateSpeed={1.35}
            />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
