"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function BentoTile({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl bg-panel border border-white/5 p-5 hover:border-accent/40 ${className}`}
    >
      <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}
