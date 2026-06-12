"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.1 },
        },
      }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-6"
    >
      {children}
    </motion.div>
  );
}
