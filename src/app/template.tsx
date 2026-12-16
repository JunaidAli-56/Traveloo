"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

let firstPage = true;

/**
 * Re-mounts on every navigation, giving each page a soft fade-and-rise entrance.
 * The first page skips it: hiding it would leave the screen blank until JavaScript loads.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    firstPage = false;
  }, []);

  return (
    <motion.div
      initial={firstPage ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
