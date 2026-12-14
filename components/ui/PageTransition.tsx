"use client";
import { motion, AnimatePresence, type Transition, type TargetAndTransition } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getNavDir, type NavType } from "@/components/ui/navDir";

type Variant = { initial: TargetAndTransition; animate: TargetAndTransition; transition: Transition };

/* ─── Ease-out expo ───────────────────────────────────────────────────────── */
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/*
 * La nouvelle page entre à opacity:1 dès la frame 0 — elle couvre
 * immédiatement l'ancienne page. Pas de flash blanc possible,
 * même si App Router démonte l'ancienne page avant que l'exit anime.
 * Le y:16 donne un léger lift sans créer de gap visible.
 */
const ENTRY: Record<NavType, Variant> = {
  "right": {
    initial:    { y: 16, opacity: 1 },
    animate:    { y: 0,  opacity: 1 },
    transition: { duration: 0.52, ease: EASE_OUT },
  },
  "left": {
    initial:    { y: 16, opacity: 1 },
    animate:    { y: 0,  opacity: 1 },
    transition: { duration: 0.46, ease: EASE_OUT },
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
  transition: { duration: 0.28, ease: "easeIn" },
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
  const v = ENTRY[entryType] ?? ENTRY["right"];

  return (
    <motion.div
      data-page-scroll=""
      initial={{ ...v.initial, zIndex: 2 }}
      animate={{ ...v.animate, zIndex: 2 }}
      exit={{ opacity: 0, zIndex: 1, transition: { duration: 0.28, ease: "easeIn" } }}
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
