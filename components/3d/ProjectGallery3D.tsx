"use client";

import React, { useRef, useMemo, useEffect, useState, type CSSProperties } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ── Types ────────────────────────────────────────────────────────────────

export interface ProjectItem {
  title: string;
  href: string;
  accentColor?: string;
  label?: string;
  tags?: string[];
}

// ── Projets ───────────────────────────────────────────────────────────────

// w/h calculés sur le ratio exact de chaque image source
const SCREENS_DATA = [
  {
    label: "PayNow",
    img: "/paynow-screens/dashboard.png", w: 3.6, h: 2.25,
    desc: "La trésorerie d'une PME, c'est souvent une feuille Excel et beaucoup d'anxiété. J'ai conçu un tableau de bord pour y voir clair.",
  },
  {
    label: "Sentinelle",
    img: "/figma/project-1.png", w: 3.6, h: 2.03,
    desc: "La conformité bancaire, c'est critique. Les outils qui l'accompagnent sont rarement à la hauteur. J'ai essayé de changer ça.",
  },
  {
    label: "Kineo",
    img: "/figma/project-2.png", w: 3.6, h: 2.06,
    desc: "La rééducation, c'est 20 minutes chez le kiné et le reste du temps tout seul. Cette appli existe pour combler le vide.",
  },
  {
    label: "Don Bosco",
    img: "/figma/project-3.png", w: 3.6, h: 2.10,
    desc: "Les sites d'établissements scolaires ont mauvaise réputation. Méritée. J'ai essayé de faire mieux.",
  },
  {
    label: "Prototype",
    img: "/figma/project-4.png", w: 3.6, h: 2.22,
    desc: "Une contrainte minimum, une palette sombre et l'envie d'explorer ce que l'UI peut être quand on se lâche un peu.",
  },
  {
    label: "Holy",
    img: "/figma/project-5.png", w: 3.6, h: 2.02,
    desc: "Créer une identité pour une marque qui n'existe pas encore. Le brief le plus libre et le plus vertigineux à la fois.",
  },
  {
    label: "Révision",
    img: "/revision/profile.png", w: 1.1, h: 2.38,
    desc: "On révise mal parce qu'on s'y prend mal. Cette appli aide à s'organiser, pas juste à mémoriser.",
  },
  {
    label: "Onboarding",
    img: "/onboarding/hero.png", w: 3.6, h: 2.39,
    desc: "Les premières minutes dans un nouveau produit sont déterminantes. J'ai conçu ce parcours pour que ça se passe bien.",
  },
] as const;

const N        = SCREENS_DATA.length;
const SPACING  = 4.2;
const DEVICE_X = SCREENS_DATA.map((_, i) => (i - (N - 1) / 2) * SPACING);
const SNAPS    = DEVICE_X.map(x => -x);
const CLAMP    = Math.abs(SNAPS[0]);

// ── Helpers ───────────────────────────────────────────────────────────────

function snapNearestIdx(offset: number): number {
  let best = 0;
  let bestDist = Math.abs(SNAPS[0] - offset);
  for (let i = 1; i < SNAPS.length; i++) {
    const d = Math.abs(SNAPS[i] - offset);
    if (d < bestDist) { bestDist = d; best = i; }
  }
  return best;
}

// ── Shadow texture ────────────────────────────────────────────────────────

function mkShadowTex(): THREE.CanvasTexture {
  const W = 512, H = 256;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d")!;
  const r = H / 2;
  const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, r);
  grad.addColorStop(0,    "rgba(8,6,24,0.40)");
  grad.addColorStop(0.30, "rgba(8,6,24,0.16)");
  grad.addColorStop(0.65, "rgba(8,6,24,0.04)");
  grad.addColorStop(1,    "rgba(0,0,0,0)");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ── Rounded-rectangle ShapeGeometry ──────────────────────────────────────

function roundedRect(w: number, h: number, r: number): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  const hw = w / 2, hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo( hw - r, -hh);
  shape.absarc( hw - r, -hh + r, r, -Math.PI / 2, 0,               false);
  shape.lineTo( hw,      hh - r);
  shape.absarc( hw - r,  hh - r, r,  0,            Math.PI / 2,     false);
  shape.lineTo(-hw + r,  hh);
  shape.absarc(-hw + r,  hh - r, r,  Math.PI / 2,  Math.PI,         false);
  shape.lineTo(-hw,     -hh + r);
  shape.absarc(-hw + r, -hh + r, r,  Math.PI,      Math.PI * 3 / 2, false);
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape, 20);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv  = geo.attributes.uv       as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  }
  uv.needsUpdate = true;
  return geo;
}

// ── Drag state ────────────────────────────────────────────────────────────

interface Drag {
  isDragging: boolean;
  pointerStartX: number;
  startOffsetX: number;
  targetOffsetX: number;
  currentOffsetX: number;
}

// ── ScreenCard ────────────────────────────────────────────────────────────

function ScreenCard({
  localX, width, height, texture, groupRef, drag,
}: {
  localX: number;
  width: number;
  height: number;
  texture: THREE.Texture;
  groupRef: { current: THREE.Group | null };
  drag: { current: Drag };
}) {
  const frameRef  = useRef<THREE.MeshStandardMaterial>(null);
  const screenRef = useRef<THREE.MeshBasicMaterial>(null);
  const shadowRef = useRef<THREE.MeshBasicMaterial>(null);

  const frameGeo  = useMemo(() => roundedRect(width + 0.03, height + 0.03, 0.10), [width, height]);
  const screenGeo = useMemo(() => roundedRect(width, height, 0.08), [width, height]);
  const shadowGeo = useMemo(() => new THREE.PlaneGeometry(width * 1.6, 1.1), [width]);
  const shadowTex = useMemo(() => mkShadowTex(), []);

  useEffect(() => () => {
    frameGeo.dispose(); screenGeo.dispose();
    shadowGeo.dispose(); shadowTex.dispose();
  }, [frameGeo, screenGeo, shadowGeo, shadowTex]);

  useFrame(() => {
    if (!groupRef.current) return;
    const worldX = localX + drag.current.currentOffsetX;
    const dist   = Math.abs(worldX);

    const tOpacity = 0.35 + 0.65 * Math.exp(-dist * 0.5);
    const tZ       = -dist * 0.14;
    const tScale   = 0.86 + 0.14 * Math.exp(-dist * 0.45);
    const tRotY    = -worldX * 0.095;

    if (frameRef.current)  frameRef.current.opacity  = THREE.MathUtils.lerp(frameRef.current.opacity,  tOpacity,       0.09);
    if (screenRef.current) screenRef.current.opacity = THREE.MathUtils.lerp(screenRef.current.opacity, tOpacity,       0.09);
    if (shadowRef.current) shadowRef.current.opacity = THREE.MathUtils.lerp(shadowRef.current.opacity, tOpacity * 0.6, 0.09);

    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, tZ,    0.09);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, tRotY, 0.09);
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, tScale, 0.09);
    groupRef.current.scale.setScalar(s);
  });

  return (
    <group ref={groupRef as React.RefObject<THREE.Group>} position={[localX, 0, 0]}>
      <mesh geometry={frameGeo} position={[0, 0, -0.002]}>
        <meshStandardMaterial
          ref={frameRef}
          transparent
          color={0xeaebec}
          metalness={0.1}
          roughness={0.7}
        />
      </mesh>
      <mesh geometry={screenGeo} position={[0, 0, 0.012]}>
        <meshBasicMaterial ref={screenRef} map={texture} transparent />
      </mesh>
      <mesh geometry={shadowGeo} position={[0, -height / 2 - 0.18, -0.28]}>
        <meshBasicMaterial ref={shadowRef} map={shadowTex} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

// ── Scene ─────────────────────────────────────────────────────────────────

function Scene({ drag }: { drag: { current: Drag } }) {
  const { gl } = useThree();

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    return SCREENS_DATA.map(({ img }) => {
      const t = loader.load(img);
      t.colorSpace      = THREE.SRGBColorSpace;
      t.minFilter       = THREE.LinearFilter;
      t.magFilter       = THREE.LinearFilter;
      t.generateMipmaps = false;
      t.anisotropy      = maxAniso;
      return t;
    });
  }, [gl]);

  useEffect(() => () => { textures.forEach(t => t.dispose()); }, [textures]);

  // Refs stables pour les N groupes 3D
  const groupRefs = useRef(SCREENS_DATA.map(() => ({ current: null as THREE.Group | null })));
  const devicesGroupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const d = drag.current;
    const gap = Math.abs(d.targetOffsetX - d.currentOffsetX);
    const lf  = gap > 1.0 ? 0.15 : 0.1;
    d.currentOffsetX = THREE.MathUtils.lerp(d.currentOffsetX, d.targetOffsetX, lf);
    if (devicesGroupRef.current) devicesGroupRef.current.position.x = d.currentOffsetX;
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 6]} intensity={0.55} />
      <directionalLight position={[-3, 2, 4]} intensity={0.3} color={0xe8eeff} />
      <group ref={devicesGroupRef}>
        {SCREENS_DATA.map((s, i) => (
          <ScreenCard
            key={i}
            localX={DEVICE_X[i]}
            width={s.w}
            height={s.h}
            texture={textures[i]}
            groupRef={groupRefs.current[i]}
            drag={drag}
          />
        ))}
      </group>
    </>
  );
}

// ── Main export ───────────────────────────────────────────────────────────

export function ProjectGallery3D({ projects = [] }: { projects?: ProjectItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const setActiveIdxRef = useRef(setActiveIdx);
  setActiveIdxRef.current = setActiveIdx;

  const drag = useRef<Drag>({
    isDragging: false,
    pointerStartX: 0,
    startOffsetX: SNAPS[0],
    targetOffsetX: SNAPS[0],
    currentOffsetX: SNAPS[0],
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const dragVelocity = useRef(0);
  const lastClientX  = useRef(0);

  const goTo = (idx: number) => {
    if (idx < 0 || idx >= N) return;
    drag.current.targetOffsetX = SNAPS[idx];
    setActiveIdxRef.current(idx);
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!drag.current.isDragging) return;
      dragVelocity.current = e.clientX - lastClientX.current;
      lastClientX.current  = e.clientX;
      const dx = (e.clientX - drag.current.pointerStartX) * 0.015;
      drag.current.targetOffsetX = Math.max(-CLAMP, Math.min(CLAMP, drag.current.startOffsetX + dx));
    };
    const onUp = () => {
      if (!drag.current.isDragging) return;
      drag.current.isDragging = false;
      const vel = dragVelocity.current;
      const curIdx = snapNearestIdx(drag.current.targetOffsetX);
      let newIdx = curIdx;
      if      (vel < -4 && curIdx < N - 1) newIdx = curIdx + 1;
      else if (vel >  4 && curIdx > 0)     newIdx = curIdx - 1;
      drag.current.targetOffsetX = SNAPS[newIdx];
      setActiveIdxRef.current(newIdx);
      if (containerRef.current) containerRef.current.style.cursor = "grab";
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup",   onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup",   onUp);
    };
  }, []);

  const ff = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif";

  const arrowStyle = (side: "left" | "right"): CSSProperties => ({
    position: "absolute",
    [side]: 28,
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 15,
    width: 44,
    height: 44,
    borderRadius: "50%",
    border: "1px solid rgba(0,0,0,0.09)",
    background: "rgba(255,255,255,0.78)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: 20,
    color: "#36393f",
    boxShadow: "0 2px 14px rgba(0,0,0,0.07)",
    pointerEvents: "auto",
    lineHeight: 1,
    opacity: 1,
  });

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", width: "100%", height: "100vh", background: "#ffffff",
        userSelect: "none", cursor: "grab", fontFamily: ff, color: "#1c1d20" }}
      onPointerDown={(e) => {
        drag.current.isDragging    = true;
        drag.current.pointerStartX = e.clientX;
        drag.current.startOffsetX  = drag.current.targetOffsetX;
        dragVelocity.current       = 0;
        lastClientX.current        = e.clientX;
        if (containerRef.current) containerRef.current.style.cursor = "grabbing";
      }}
    >
      {/* Header */}
      <div style={{ position: "absolute", top: 34, left: 0, right: 0, zIndex: 10,
        pointerEvents: "none", textAlign: "center" }}>
        <div style={{ fontSize: "clamp(12px,1.35vw,20px)", fontWeight: 500, letterSpacing: "0.14em",
          textTransform: "uppercase", color: "#26282c", marginBottom: 14 }}>
          ANNA VIGNAUD · PRODUCT DESIGNER UX/UI
        </div>
        <h2 style={{ margin: 0, fontSize: "clamp(24px,3.3vw,48px)", fontWeight: 300,
          letterSpacing: "0.12em", textTransform: "uppercase", color: "#6f747d" }}>
          PROJETS SÉLECTIONNÉS
        </h2>
      </div>

      {/* Nom du projet centré */}
      <div style={{ position: "absolute", bottom: 100, left: 0, right: 0, zIndex: 10,
        pointerEvents: "none", textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: "clamp(12px,1.1vw,16px)", fontWeight: 400,
          letterSpacing: "0.06em", color: "#b0b4bc" }}>
          {SCREENS_DATA[activeIdx].label}
        </p>
      </div>

      {/* Flèche gauche */}
      <button
        onClick={(e) => { e.stopPropagation(); goTo(activeIdx - 1); }}
        style={{ ...arrowStyle("left"), opacity: activeIdx === 0 ? 0.3 : 1 }}
        aria-label="Projet précédent"
      >‹</button>

      {/* Flèche droite */}
      <button
        onClick={(e) => { e.stopPropagation(); goTo(activeIdx + 1); }}
        style={{ ...arrowStyle("right"), opacity: activeIdx === N - 1 ? 0.3 : 1 }}
        aria-label="Projet suivant"
      >›</button>

      {/* Description du projet */}
      <div style={{ position: "absolute", bottom: 52, left: "50%", transform: "translateX(-50%)",
        zIndex: 10, pointerEvents: "none", textAlign: "center",
        width: "min(520px, 80vw)" }}>
        <p style={{ margin: 0, fontSize: "clamp(12px, 1vw, 14px)", lineHeight: 1.6,
          color: "#9ba1ab", letterSpacing: "0.01em" }}>
          {SCREENS_DATA[activeIdx].desc}
        </p>
      </div>

      {/* Nav dots */}
      <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
        zIndex: 15, display: "flex", gap: 7, alignItems: "center" }}>
        {SNAPS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: activeIdx === i ? 18 : 6, height: 6, borderRadius: 999,
              border: "none", padding: 0,
              background: activeIdx === i ? "#2b2e34" : "#d1d5db",
              cursor: "pointer", transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>

      {/* R3F Canvas */}
      <Canvas
        style={{ position: "absolute", inset: 0 }}
        camera={{ fov: 34, position: [0, 0, 7.5] as [number, number, number], near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.NoToneMapping;
          gl.setClearColor(0xffffff, 1);
        }}
      >
        <Scene drag={drag} />
      </Canvas>
    </div>
  );
}
