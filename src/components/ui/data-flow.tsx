"use client";

import { motion } from "framer-motion";

export default function DataFlow() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
      viewBox="0 0 1440 800"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <motion.path
        d="M0 400 C300 300 500 500 900 350 C1100 300 1300 450 1440 380"
        stroke="rgba(120,140,255,0.45)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      <motion.path
        d="M0 500 C200 450 500 650 900 500 C1200 420 1300 550 1440 520"
        stroke="rgba(150,170,255,0.35)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}