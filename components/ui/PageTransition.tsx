"use client";
import { motion, AnimatePresence, type Transition, type TargetAndTransition } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { getNavDir, type NavType } from "@/components/ui/navDir";

type Variant = { initial: TargetAndTransition; animate: TargetAndTransition; transition: Transition };

const ENTRY: Record<NavType, Variant> = {
  "zoom-in": {
    initial:    { opacity: 0 },
    animate:    { opacity: 1 },
    transition: { duration: 0.3, delay: 0.08 },
  },
  "zoom-out": {
    initial:    { scale: 1.5, opacity: 0 },
    animate:    { scale: 1,   opacity: 1 },
    transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
  },
  "right": {
    initial:    { x: "100vw" },
    animate:    { x: 0 },
    transition: { duration: 0.48, ease: [0.76, 0, 0.24, 1] },
  },
  "left": {
    initial:    { x: "-100vw" },
    animate:    { x: 0 },
    transition: { duration: 0.48, ease: [0.76, 0, 0.24, 1] },
  },
};

const EXIT: Record<NavType, TargetAndTransition> = {
  "zoom-in":  { opacity: 0, transition: { duration: 0.1 } },
  "zoom-out": { scale: 0.88, opacity: 0, transition: { duration: 0.3, ease: "easeIn" } },
  "right":    { opacity: 0, transition: { duration: 0.1 } },
  "left":     { opacity: 0, transition: { duration: 0.1 } },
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
  // Track the NEXT nav type to pick the right exit animation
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
        willChange: "transform, opacity",
      }}
    >
      {children}
    </motion.div>
  );
}
