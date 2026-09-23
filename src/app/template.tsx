"use client";

import { motion } from "framer-motion";

/** Soft page transition: a plain fade, no movement. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div data-reveal initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
