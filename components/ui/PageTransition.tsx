"use client";
import { motion, AnimatePresence, type Transition, type TargetAndTransition } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { getNavDir, type NavType } from "@/components/ui/navDir";

type Variant = { initial: TargetAndTransition; animate: TargetAndTransition; transition: Transition };

/* ─── Camera-pan easing (ease-in-out cubic) ─────────────────────────────── */
const PAN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const DUR = 0.65;

const ENTRY: Record<NavType, Variant> = {
  /* Accueil → Projet : plan de travail glisse vers la droite */
  "right": {
    initial:    { x: "100vw" },
    animate:    { x: 0 },
    transition: { duration: DUR, ease: PAN },
  },
  /* Projet → Accueil : plan de travail revient vers la gauche */
  "left": {
    initial:    { x: "-100vw" },
    animate:    { x: 0 },
    transition: { duration: DUR, ease: PAN },
  },
  /* Fallback léger pour autres navigations */
  "zoom-in": {
    initial:    { opacity: 0 },
    animate:    { opacity: 1 },
    transition: { duration: 0.28 },
  },
  "zoom-out": {
    initial:    { opacity: 0 },
    animate:    { opacity: 1 },
    transition: { duration: 0.28 },
  },
};

const EXIT: Record<NavType, TargetAndTransition> = {
  /* Sortie gauche quand la caméra pan vers la droite */
  "right":    { x: "-100vw", transition: { duration: DUR, ease: PAN } },
  /* Sortie droite quand la caméra revient vers la gauche */
  "left":     { x: "100vw",  transition: { duration: DUR, ease: PAN } },
  "zoom-in":  { opacity: 0,  transition: { duration: 0.15 } },
  "zoom-out": { opacity: 0,  transition: { duration: 0.15 } },
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="sync" initial={false}>
      <PageLayer key={pathname}>{children}</PageLayer>
    </AnimatePresence>
  );
}

function PageLayer({ children }: { children: React.ReactNode }) {
  const [entryType] = useState<NavType>(() => getNavDir());
  const [exitAnim, setExitAnim] = useState<TargetAndTransition>(EXIT[entryType]);

  useEffect(() => {
    const h = (e: Event) => {
      const next = (e as CustomEvent<NavType>).detail;
      setExitAnim(EXIT[next] ?? EXIT["zoom-in"]);
    };
    window.addEventListener("pf-nav", h);
    return () => window.removeEventListener("pf-nav", h);
  }, []);

  const v = ENTRY[entryType] ?? ENTRY["right"];

  return (
    <motion.div
      initial={v.initial}
      animate={v.animate}
      exit={exitAnim}
      transition={v.transition}
      style={{
        position: "fixed",
        inset: 0,
        overflowY: "auto",
        overflowX: "hidden",
        willChange: "transform",
      }}
    >
      {children}
    </motion.div>
  );
}
