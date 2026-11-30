"use client";
import { motion, AnimatePresence, type Transition, type TargetAndTransition } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getNavDir, type NavType } from "@/components/ui/navDir";

type Variant = { initial: TargetAndTransition; animate: TargetAndTransition; transition: Transition };

const VARIANTS: Record<NavType, Variant> = {
  "zoom-in": {
    initial:    { opacity: 0 },
    animate:    { opacity: 1 },
    transition: { duration: 0.32, delay: 0.06 },
  },
  "zoom-out": {
    initial:    { scale: 1.1, opacity: 0 },
    animate:    { scale: 1, opacity: 1 },
    transition: { duration: 0.54, ease: [0.76, 0, 0.24, 1] },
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

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="sync" initial={false}>
      <PageLayer key={pathname}>{children}</PageLayer>
    </AnimatePresence>
  );
}

function PageLayer({ children }: { children: React.ReactNode }) {
  const [navType] = useState<NavType>(() => getNavDir());
  const v = VARIANTS[navType] ?? VARIANTS["right"];

  return (
    <motion.div
      initial={v.initial}
      animate={v.animate}
      exit={{ opacity: 0, transition: { duration: 0.14 } }}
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
