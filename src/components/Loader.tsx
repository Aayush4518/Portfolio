"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const MotionImage = motion.create(Image);

export default function Loader({ onSpinComplete }: { onSpinComplete: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 } }}
    >
      <motion.div
        className="absolute inset-0 bg-background pointer-events-auto"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      
      <div className="relative flex items-center justify-center w-56 h-56">
        {/* Stroke Fill Circular Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 100 100"
        >
          <motion.circle
            cx="50"
            cy="50"
            r="48"
            fill="transparent"
            stroke="var(--accent)"
            strokeWidth="0.5"
            strokeDasharray="301.59"
            initial={{ strokeDashoffset: 301.59 }}
            animate={{ strokeDashoffset: [301.59, 0, 0, -301.59] }}
            onAnimationComplete={onSpinComplete}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.1,
              ease: "easeIn",
              repeat: 0,
            }}
          />
        </svg>

        {/* Center Logo */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <MotionImage
            layoutId="logo"
            className="rounded-full w-25 h-25 object-cover pointer-events-auto"
            src="/logo.svg"
            alt="logo"
            width={100}
            height={100}
            priority
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
}
