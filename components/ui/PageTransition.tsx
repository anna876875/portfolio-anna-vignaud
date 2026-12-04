"use client";
import { motion, AnimatePresence, type Transition, type TargetAndTransition } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getNavDir, type NavType } from "@/components/ui/navDir";

type Variant = { initial: TargetAndTransition; animate: TargetAndTransition; transition: Transition };

/* ─── Ease-out expo ───────────────────────────────────────────────────────── */
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ENTRY: Record<NavType, Variant> = {
  "right": {
    initial:    { opacity: 0, y: 14, scale: 0.99 },
    animate:    { opacity: 1, y: 0,  scale: 1    },
    transition: { duration: 0.42, ease: EASE_OUT },
  },
  "left": {
    initial:    { opacity: 0, y: 14, scale: 0.99 },
    animate:    { opacity: 1, y: 0,  scale: 1    },
    transition: { duration: 0.38, ease: EASE_OUT },
  },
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

const EXIT: TargetAndTransition = {
  opacity: 0,
  scale: 0.98,
  transition: { duration: 0.18, ease: "easeIn" },
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageLayer key={pathname}>{children}</PageLayer>
    </AnimatePresence>
  );
}

function PageLayer({ children }: { children: React.ReactNode }) {
  const [entryType] = useState<NavType>(() => getNavDir());
  const v = ENTRY[entryType] ?? ENTRY["right"];

  return (
    <motion.div
      initial={v.initial}
      animate={v.animate}
      exit={EXIT}
      transition={v.transition}
      style={{
        position: "fixed",
        inset: 0,
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      {children}
    </motion.div>
  );
}
