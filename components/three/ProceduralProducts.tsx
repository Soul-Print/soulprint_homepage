"use client";

import { useMemo, type ReactNode } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { CategoryId, MaterialKey } from "@/types";
import { THEME } from "@/lib/themeColors";
import { MATERIAL_PROFILES } from "@/data/materials";
import {
  getMicroNoiseTexture,
  getSamplePhotoTexture,
} from "@/components/three/photoTexture";

interface MaterialPropsBag {
  color: string;
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  transmission: number;
  thickness: number;
  ior: number;
  sheen: number;
  sheenRoughness: number;
  sheenColor: string;
  bumpMap: THREE.Texture | null;
  bumpScale: number;
  transparent: boolean;
  opacity: number;
}

export function buildMaterialProps(
  materialKey: MaterialKey,
  overrideColor?: string
): MaterialPropsBag {
  const profile = MATERIAL_PROFILES[materialKey];
  const physics = profile.physics;
  const needsNoise =
    materialKey === "plush-fleece" ||
    materialKey === "soft-fabric" ||
    materialKey === "satin-velvet" ||
    materialKey === "matte-polymer";

  const isTransmissive = physics.transmission > 0.1;

  return {
    color: overrideColor ?? physics.color,
    roughness: physics.roughness,
    metalness: physics.metalness,
    clearcoat: physics.clearcoat,
    clearcoatRoughness: physics.clearcoatRoughness,
    transmission: physics.transmission,
    thickness: physics.thickness,
    ior: physics.ior,
    sheen: physics.sheen,
    sheenRoughness: physics.sheenRoughness,
    sheenColor: physics.sheenColor,
    bumpMap: needsNoise ? getMicroNoiseTexture() : null,
    bumpScale: materialKey === "plush-fleece" ? 0.025 : 0.006,
    transparent: isTransmissive,
    opacity: isTransmissive ? 0.94 : 1,
  };
}

interface ProceduralProductProps {
  categoryId: CategoryId;
  materialKey: MaterialKey;
  photoVariant?: number;
  customPhotoTexture?: THREE.Texture | null;
}

function PhysicalSurface({
  materialKey,
  overrideColor,
}: {
  materialKey: MaterialKey;
  overrideColor?: string;
}) {
  const props = useMemo(
    () => buildMaterialProps(materialKey, overrideColor),
    [materialKey, overrideColor]
  );

  return (
    <meshPhysicalMaterial
      color={props.color}
      roughness={props.roughness}
      metalness={props.metalness}
      clearcoat={props.clearcoat}
      clearcoatRoughness={props.clearcoatRoughness}
      transmission={props.transmission}
      thickness={props.thickness}
      ior={props.ior}
      sheen={props.sheen}
      sheenRoughness={props.sheenRoughness}
      sheenColor={props.sheenColor}
      bumpMap={props.bumpMap}
      bumpScale={props.bumpScale}
      transparent={props.transparent}
      opacity={props.opacity}
    />
  );
}

/** 01. Phone Cover with camera bezel, 3 lenses, buttons, and photo back */
function PhoneCoverModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  const isGlass = materialKey === "tempered-glass";

  return (
    <group>
      {/* Bumper / shell */}
      <RoundedBox args={[0.92, 1.84, 0.12]} radius={0.11} smoothness={5} castShadow receiveShadow>
        <PhysicalSurface
          materialKey={materialKey}
          overrideColor={isGlass ? THEME.text : undefined}
        />
      </RoundedBox>

      {/* Photo print plate */}
      <mesh position={[0, 0, 0.062]} castShadow>
        <planeGeometry args={[0.8, 1.7]} />
        <meshPhysicalMaterial
          map={photoTex}
          roughness={materialKey === "matte-polymer" ? 0.65 : 0.14}
          clearcoat={materialKey === "matte-polymer" ? 0.05 : 0.95}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Tempered glass overlay plate when Glass finish is active */}
      {isGlass && (
        <RoundedBox
          args={[0.84, 1.74, 0.025]}
          radius={0.08}
          smoothness={4}
          position={[0, 0, 0.072]}
        >
          <meshPhysicalMaterial
            color={THEME.orbMint}
            roughness={0.04}
            transmission={0.88}
            thickness={0.35}
            ior={1.52}
            clearcoat={1}
            transparent
            opacity={0.95}
          />
        </RoundedBox>
      )}

      {/* Side tactile buttons */}
      <RoundedBox
        args={[0.03, 0.18, 0.04]}
        radius={0.01}
        position={[0.47, 0.25, 0]}
      >
        <meshStandardMaterial color={THEME.textMuted} metalness={0.85} roughness={0.25} />
      </RoundedBox>
      <RoundedBox
        args={[0.03, 0.14, 0.04]}
        radius={0.01}
        position={[-0.47, 0.32, 0]}
      >
        <meshStandardMaterial color={THEME.textMuted} metalness={0.85} roughness={0.25} />
      </RoundedBox>

      {/* Raised camera bezel island */}
      <RoundedBox
        args={[0.36, 0.4, 0.045]}
        radius={0.06}
        smoothness={4}
        position={[-0.21, 0.64, 0.078]}
      >
        <meshPhysicalMaterial
          color={THEME.text}
          metalness={0.55}
          roughness={0.25}
          clearcoat={0.6}
        />
      </RoundedBox>

      {/* Three camera lenses */}
      {[
        [-0.28, 0.72],
        [-0.28, 0.56],
        [-0.12, 0.64],
      ].map(([x, y], idx) => (
        <group key={idx} position={[x ?? 0, y ?? 0, 0.104]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.058, 0.058, 0.02, 24]} />
            <meshStandardMaterial
              color={THEME.bgAlt}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 0, 0.012]}>
            <circleGeometry args={[0.042, 24]} />
            <meshPhysicalMaterial
              color={THEME.text}
              roughness={0.05}
              metalness={0.2}
              clearcoat={1}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** 02. Ceramic / Magic Mug with lathe hollow profile and C-handle */
function MugPrintModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  const isMagic = materialKey === "matte-ceramic";

  const latheGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.68),
      new THREE.Vector2(0.5, -0.68),
      new THREE.Vector2(0.55, -0.62),
      new THREE.Vector2(0.56, 0.64),
      new THREE.Vector2(0.54, 0.68),
      new THREE.Vector2(0.49, 0.68),
      new THREE.Vector2(0.48, -0.56),
      new THREE.Vector2(0.0, -0.56),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const handleGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.52, 0.42, 0),
      new THREE.Vector3(0.86, 0.44, 0),
      new THREE.Vector3(0.92, 0.0, 0),
      new THREE.Vector3(0.84, -0.44, 0),
      new THREE.Vector3(0.52, -0.42, 0),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.075, 16, false);
  }, []);

  return (
    <group position={[-0.1, 0, 0]}>
      <mesh geometry={latheGeometry} castShadow receiveShadow>
        <PhysicalSurface
          materialKey={materialKey}
          overrideColor={isMagic ? THEME.text : THEME.surface}
        />
      </mesh>
      <mesh geometry={handleGeometry} castShadow receiveShadow>
        <PhysicalSurface
          materialKey={materialKey}
          overrideColor={isMagic ? THEME.text : THEME.surface}
        />
      </mesh>

      {/* Panoramic photo wrap */}
      <mesh position={[0, -0.01, 0]} rotation={[0, -Math.PI * 0.45, 0]}>
        <cylinderGeometry
          args={[0.566, 0.56, 1.05, 48, 1, true, 0, Math.PI * 1.48]}
        />
        <meshPhysicalMaterial
          map={photoTex}
          roughness={isMagic ? 0.45 : 0.12}
          clearcoat={isMagic ? 0.35 : 0.98}
          clearcoatRoughness={0.08}
          transparent={isMagic}
          opacity={isMagic ? 0.72 : 1}
        />
      </mesh>
    </group>
  );
}

/** 03. Key Chain with acrylic/metal/wood body and split metal ring */
function KeyChainModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  const isAcrylic = materialKey === "clear-acrylic";

  return (
    <group>
      {/* Top keyring assembly */}
      <group position={[0, 0.72, 0]}>
        <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
          <torusGeometry args={[0.2, 0.028, 16, 40]} />
          <meshStandardMaterial
            color={THEME.bg}
            metalness={0.94}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.042, 0.042, 0.18, 16]} />
          <meshStandardMaterial
            color={THEME.bgAlt}
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Main pendant tag */}
      <group position={[0, -0.14, 0]}>
        <RoundedBox
          args={[0.92, 1.12, isAcrylic ? 0.14 : 0.09]}
          radius={0.14}
          smoothness={5}
          castShadow
          receiveShadow
        >
          <PhysicalSurface materialKey={materialKey} />
        </RoundedBox>

        {/* Eyelet grommet */}
        <mesh position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.055, 0.018, 12, 24]} />
          <meshStandardMaterial
            color={THEME.bg}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Photo inlay front & back */}
        <mesh position={[0, -0.05, isAcrylic ? 0.03 : 0.048]}>
          <planeGeometry args={[0.74, 0.8]} />
          <meshPhysicalMaterial
            map={photoTex}
            roughness={0.16}
            clearcoat={0.8}
          />
        </mesh>
        <mesh
          position={[0, -0.05, isAcrylic ? -0.03 : -0.048]}
          rotation={[0, Math.PI, 0]}
        >
          <planeGeometry args={[0.74, 0.8]} />
          <meshPhysicalMaterial
            map={photoTex}
            roughness={0.16}
            clearcoat={0.8}
          />
        </mesh>
      </group>
    </group>
  );
}

/** 04. Insulated Water Bottle with brushed cap & carry ring */
function WaterBottleModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  const bottleLathe = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -0.95),
      new THREE.Vector2(0.4, -0.95),
      new THREE.Vector2(0.45, -0.88),
      new THREE.Vector2(0.45, 0.35),
      new THREE.Vector2(0.38, 0.56),
      new THREE.Vector2(0.24, 0.72),
      new THREE.Vector2(0.24, 0.82),
      new THREE.Vector2(0, 0.82),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  return (
    <group>
      <mesh geometry={bottleLathe} castShadow receiveShadow>
        <PhysicalSurface materialKey={materialKey} />
      </mesh>

      {/* Photo wrap sleeve */}
      <mesh position={[0, -0.26, 0]} rotation={[0, -Math.PI * 0.5, 0]}>
        <cylinderGeometry
          args={[0.454, 0.454, 1.12, 48, 1, true, 0, Math.PI * 1.65]}
        />
        <meshPhysicalMaterial
          map={photoTex}
          roughness={materialKey === "matte-polymer" ? 0.62 : 0.22}
          metalness={materialKey === "brushed-metal" ? 0.25 : 0.04}
          clearcoat={materialKey === "matte-polymer" ? 0.1 : 0.85}
        />
      </mesh>

      {/* Screw cap */}
      <mesh position={[0, 0.88, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.22, 32]} />
        <meshStandardMaterial
          color={THEME.text}
          metalness={0.55}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.99, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.04, 32]} />
        <meshStandardMaterial
          color={THEME.bgAlt}
          metalness={0.92}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 1.07, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.1, 0.022, 12, 24, Math.PI]} />
        <meshStandardMaterial
          color={THEME.textMuted}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

/** 05. T-Shirt custom extruded apparel shape */
function TShirtModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  const shirtGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.56, -0.82);
    s.lineTo(0.56, -0.82);
    s.lineTo(0.56, 0.16);
    s.lineTo(0.95, 0.04);
    s.lineTo(1.06, 0.44);
    s.lineTo(0.58, 0.72);
    s.lineTo(0.24, 0.78);
    s.quadraticCurveTo(0, 0.6, -0.24, 0.78);
    s.lineTo(-0.58, 0.72);
    s.lineTo(-1.06, 0.44);
    s.lineTo(-0.95, 0.04);
    s.lineTo(-0.56, 0.16);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.045,
      bevelThickness: 0.055,
    });
    geo.center();
    return geo;
  }, []);

  return (
    <group>
      <mesh geometry={shirtGeo} castShadow receiveShadow>
        <PhysicalSurface materialKey={materialKey} overrideColor={THEME.textMuted} />
      </mesh>

      {/* Collar ribbing ring */}
      <mesh position={[0, 0.74, 0.02]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.22, 0.035, 12, 28, Math.PI]} />
        <meshPhysicalMaterial color={THEME.textMuted} roughness={0.85} sheen={0.6} />
      </mesh>

      {/* Chest photo print */}
      <mesh position={[0, 0.04, 0.172]}>
        <planeGeometry args={[0.66, 0.78]} />
        <meshPhysicalMaterial
          map={photoTex}
          roughness={0.78}
          sheen={0.5}
          sheenColor={THEME.surface}
        />
      </mesh>
    </group>
  );
}

/** 06. Soft Inflated Cushion Pillow with piping border */
function PillowModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  return (
    <group>
      {/* Plump pillow core */}
      <mesh scale={[1.18, 1.18, 0.46]} castShadow receiveShadow>
        <sphereGeometry args={[0.78, 40, 32]} />
        <PhysicalSurface materialKey={materialKey} overrideColor={THEME.accentHover} />
      </mesh>

      {/* Piping cord trim around cushion edge */}
      <RoundedBox args={[1.48, 1.48, 0.12]} radius={0.14} smoothness={4}>
        <PhysicalSurface materialKey={materialKey} overrideColor={THEME.orbBlush} />
      </RoundedBox>

      {/* Front full-bleed cushion print */}
      <RoundedBox
        args={[1.18, 1.18, 0.04]}
        radius={0.1}
        smoothness={4}
        position={[0, 0, 0.34]}
      >
        <meshPhysicalMaterial
          map={photoTex}
          roughness={materialKey === "satin-velvet" ? 0.45 : 0.75}
          sheen={0.9}
          sheenRoughness={0.45}
          sheenColor={THEME.orbBlush}
        />
      </RoundedBox>
    </group>
  );
}

/** 07. Plush Teddy Bear wearing a custom photo-printed mini t-shirt */
function TeddyBearModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  const furColor = materialKey === "soft-fabric" ? "#f5e6d3" : "#c68642";
  const padColor = "#f3d5b5";

  return (
    <group position={[0, -0.05, 0]}>
      {/* Head */}
      <mesh position={[0, 0.68, 0.03]} castShadow>
        <sphereGeometry args={[0.38, 32, 24]} />
        <PhysicalSurface materialKey="plush-fleece" overrideColor={furColor} />
      </mesh>

      {/* Ears */}
      {[-0.28, 0.28].map((x, i) => (
        <group key={i} position={[x, 0.96, -0.02]}>
          <mesh castShadow>
            <sphereGeometry args={[0.13, 20, 16]} />
            <PhysicalSurface materialKey="plush-fleece" overrideColor={furColor} />
          </mesh>
          <mesh position={[0, 0, 0.07]}>
            <sphereGeometry args={[0.07, 16, 12]} />
            <meshPhysicalMaterial color={padColor} roughness={0.9} sheen={0.8} />
          </mesh>
        </group>
      ))}

      {/* Muzzle & nose */}
      <mesh position={[0, 0.61, 0.34]} scale={[1.15, 0.88, 0.85]}>
        <sphereGeometry args={[0.14, 20, 16]} />
        <meshPhysicalMaterial color={padColor} roughness={0.88} sheen={0.7} />
      </mesh>
      <mesh position={[0, 0.65, 0.45]}>
        <sphereGeometry args={[0.045, 16, 12]} />
        <meshPhysicalMaterial color={THEME.text} roughness={0.25} clearcoat={0.6} />
      </mesh>

      {/* Glossy eyes */}
      {[-0.13, 0.13].map((x, i) => (
        <mesh key={i} position={[x, 0.74, 0.35]}>
          <sphereGeometry args={[0.038, 16, 12]} />
          <meshPhysicalMaterial color={THEME.text} roughness={0.08} clearcoat={1} />
        </mesh>
      ))}

      {/* Torso */}
      <mesh position={[0, 0.04, 0]} scale={[1.05, 1.15, 0.95]} castShadow>
        <sphereGeometry args={[0.42, 32, 24]} />
        <PhysicalSurface materialKey="plush-fleece" overrideColor={furColor} />
      </mesh>

      {/* Printable Mini T-Shirt worn on torso */}
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.37, 0.44, 0.62, 32]} />
        <PhysicalSurface materialKey="soft-fabric" overrideColor={THEME.surface} />
      </mesh>

      {/* Photo Print on Teddy's Mini-Tee */}
      <mesh position={[0, 0.09, 0.425]} rotation={[-0.08, 0, 0]}>
        <planeGeometry args={[0.36, 0.38]} />
        <meshPhysicalMaterial map={photoTex} roughness={0.76} sheen={0.45} />
      </mesh>

      {/* Arms */}
      {[-0.45, 0.45].map((x, i) => (
        <mesh
          key={i}
          position={[x, 0.14, 0.08]}
          rotation={[0.3, 0, i === 0 ? 0.55 : -0.55]}
          castShadow
        >
          <capsuleGeometry args={[0.12, 0.34, 12, 18]} />
          <PhysicalSurface materialKey="plush-fleece" overrideColor={furColor} />
        </mesh>
      ))}

      {/* Seated legs & paw pads */}
      {[-0.28, 0.28].map((x, i) => (
        <group
          key={i}
          position={[x, -0.45, 0.25]}
          rotation={[1.15, 0, i === 0 ? 0.2 : -0.2]}
        >
          <mesh castShadow>
            <capsuleGeometry args={[0.14, 0.34, 12, 18]} />
            <PhysicalSurface materialKey="plush-fleece" overrideColor={furColor} />
          </mesh>
          <mesh position={[0, -0.22, 0.06]}>
            <sphereGeometry args={[0.12, 16, 12]} />
            <meshPhysicalMaterial color={padColor} roughness={0.9} sheen={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** 08. Custom Gift Items: Illuminated Acrylic/Wood Plaque + Mini Desk Clock */
function CustomGiftItemsModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  const isAcrylic = materialKey === "clear-acrylic";

  return (
    <group>
      {/* Warm wood/metal slotted stand base */}
      <RoundedBox
        args={[1.45, 0.18, 0.58]}
        radius={0.06}
        smoothness={4}
        position={[0, -0.68, 0.04]}
        castShadow
        receiveShadow
      >
        <PhysicalSurface
          materialKey={materialKey === "brushed-metal" ? "brushed-metal" : "natural-wood"}
        />
      </RoundedBox>

      {/* Subtle warm LED lamp light strip in slot */}
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[1.05, 0.025, 0.08]} />
        <meshStandardMaterial
          color={THEME.highlight}
          emissive={THEME.highlight}
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Plaque panel */}
      <group position={[-0.14, 0.06, -0.02]} rotation={[-0.08, 0.06, 0]}>
        <RoundedBox
          args={[1.02, 1.32, 0.1]}
          radius={0.08}
          smoothness={4}
          castShadow
        >
          <PhysicalSurface materialKey={materialKey} />
        </RoundedBox>
        <mesh position={[0, 0, isAcrylic ? 0.01 : 0.053]}>
          <planeGeometry args={[0.84, 1.12]} />
          <meshPhysicalMaterial
            map={photoTex}
            roughness={0.14}
            clearcoat={0.9}
          />
        </mesh>
      </group>

      {/* Companion mini custom photo desk clock */}
      <group position={[0.52, -0.22, 0.22]} rotation={[0, -0.28, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.12, 32]} />
          <meshStandardMaterial
            color={THEME.bg}
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>
        <mesh position={[0, 0, 0.063]}>
          <circleGeometry args={[0.32, 32]} />
          <meshPhysicalMaterial map={photoTex} roughness={0.15} clearcoat={0.8} />
        </mesh>
        {/* Clock hands */}
        <mesh position={[0, 0.08, 0.07]}>
          <boxGeometry args={[0.022, 0.18, 0.01]} />
          <meshStandardMaterial color={THEME.surface} metalness={0.5} />
        </mesh>
        <mesh position={[0.07, 0, 0.07]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.02, 0.14, 0.01]} />
          <meshStandardMaterial color={THEME.highlight} metalness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

/** 09. Photo Frame with outer moulding, inner mat board, glazing, and easel */
function PhotoFrameModel({
  materialKey,
  photoTex,
}: {
  materialKey: MaterialKey;
  photoTex: THREE.Texture;
}) {
  return (
    <group rotation={[-0.08, 0, 0]}>
      {/* Rear backing board */}
      <RoundedBox
        args={[1.38, 1.72, 0.08]}
        radius={0.04}
        smoothness={3}
        position={[0, 0, -0.04]}
        castShadow
      >
        <PhysicalSurface materialKey={materialKey} />
      </RoundedBox>

      {/* Top, bottom, left, right frame bars */}
      {[
        { args: [1.42, 0.12, 0.12] as [number, number, number], pos: [0, 0.81, 0.02] as [number, number, number] },
        { args: [1.42, 0.12, 0.12] as [number, number, number], pos: [0, -0.81, 0.02] as [number, number, number] },
        { args: [0.12, 1.5, 0.12] as [number, number, number], pos: [-0.65, 0, 0.02] as [number, number, number] },
        { args: [0.12, 1.5, 0.12] as [number, number, number], pos: [0.65, 0, 0.02] as [number, number, number] },
      ].map((bar, idx) => (
        <RoundedBox
          key={idx}
          args={bar.args}
          radius={0.02}
          smoothness={3}
          position={bar.pos}
          castShadow
        >
          <PhysicalSurface materialKey={materialKey} />
        </RoundedBox>
      ))}

      {/* Inner cream gallery mat */}
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[1.18, 1.5]} />
        <meshStandardMaterial color={THEME.bg} roughness={0.85} />
      </mesh>

      {/* Photo print */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[0.96, 1.24]} />
        <meshPhysicalMaterial map={photoTex} roughness={0.22} clearcoat={0.45} />
      </mesh>

      {/* Clear protective front glazing */}
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.18, 1.5]} />
        <meshPhysicalMaterial
          color={THEME.surface}
          roughness={0.04}
          transmission={0.92}
          thickness={0.08}
          ior={1.5}
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Rear tabletop easel leg */}
      <mesh position={[0, -0.25, -0.32]} rotation={[0.45, 0, 0]} castShadow>
        <boxGeometry args={[0.24, 0.9, 0.04]} />
        <meshStandardMaterial color={THEME.text} roughness={0.7} />
      </mesh>
    </group>
  );
}

export function ProceduralProduct({
  categoryId,
  materialKey,
  photoVariant = 0,
  customPhotoTexture = null,
}: ProceduralProductProps): ReactNode {
  const defaultTex = useMemo(
    () => getSamplePhotoTexture({ flipY: true, variant: photoVariant }),
    [photoVariant]
  );
  const photoTex = customPhotoTexture ?? defaultTex;

  switch (categoryId) {
    case "phone-cover":
      return <PhoneCoverModel materialKey={materialKey} photoTex={photoTex} />;
    case "mug-print":
      return <MugPrintModel materialKey={materialKey} photoTex={photoTex} />;
    case "key-chain":
      return <KeyChainModel materialKey={materialKey} photoTex={photoTex} />;
    case "water-bottle-print":
      return <WaterBottleModel materialKey={materialKey} photoTex={photoTex} />;
    case "t-shirt-print":
      return <TShirtModel materialKey={materialKey} photoTex={photoTex} />;
    case "pillow-print":
      return <PillowModel materialKey={materialKey} photoTex={photoTex} />;
    case "teddy-bear-print":
      return <TeddyBearModel materialKey={materialKey} photoTex={photoTex} />;
    case "custom-gift-items-print":
      return (
        <CustomGiftItemsModel materialKey={materialKey} photoTex={photoTex} />
      );
    case "photo-frames":
      return <PhotoFrameModel materialKey={materialKey} photoTex={photoTex} />;
  }
}
