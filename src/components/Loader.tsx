"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-surface"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="relative h-20 w-20">
            <span className="absolute inset-0 rounded-full border-4 border-slate-200" />
            <motion.span
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-accent"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <motion.p
            className="mt-6 text-lg font-semibold"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="gradient-text">Sajitha M</span>
          </motion.p>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">
            Loading Portfolio
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
