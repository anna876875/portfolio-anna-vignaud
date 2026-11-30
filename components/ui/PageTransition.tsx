"use client";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getNavDir } from "@/components/ui/navDir";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="sync" initial={false}>
      <PageLayer key={pathname}>{children}</PageLayer>
    </AnimatePresence>
  );
}

function PageLayer({ children }: { children: React.ReactNode }) {
  const [dir] = useState<"right" | "left">(() => getNavDir());
  const enterX = dir === "left" ? "-100vw" : "100vw";

  return (
    <motion.div
      initial={{ x: enterX }}
      animate={{ x: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.08 } }}
      transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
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
