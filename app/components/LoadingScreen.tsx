"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 550);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#060608]"
        >
          <div className="flex flex-col items-center gap-5 px-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#e11d2e] animate-pulse" />
              <span className="font-display uppercase text-3xl sm:text-4xl tracking-wider text-[#f5f2eb]">
                Ruturaj Khondre
              </span>
            </div>

            <div className="w-56 h-[2px] bg-zinc-900 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="h-full bg-[#e11d2e]"
              />
            </div>

            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#8b8d98]">
              Initializing Portfolio // ITISS
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
