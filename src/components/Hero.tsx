"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const rotateLeft = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pt-28 pb-12 md:px-12 md:pt-20 lg:px-24"
    >

      {/* 3D Sphere Left */}
      <motion.div
        className="absolute -left-12 bottom-12 w-32 h-32 md:left-auto md:bottom-auto md:-left-20 md:top-32 md:w-64 md:h-64 rounded-full opacity-60 md:opacity-100"
        style={{
          y: yLeft,
          rotate: rotateLeft,
          background: "radial-gradient(circle at 30% 30%, #2a2a2a, #050505)",
          boxShadow: "inset -10px -10px 20px rgba(0,0,0,0.8), inset 10px 10px 20px rgba(255,255,255,0.05), 0 20px 40px rgba(235,89,57,0.15)"
        }}
      />

      
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black">
        <div className="hero-background absolute inset-0" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_38%,rgba(10,10,10,0.38)_64%,#0a0a0a_100%)] md:bg-[linear-gradient(to_bottom,rgba(10,10,10,0.08)_0%,rgba(10,10,10,0.12)_65%,rgba(10,10,10,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.72)_0%,rgba(10,10,10,0.38)_48%,transparent_100%)] md:hidden" />
      </div>

      <div className="relative z-10 max-w-6xl pr-24 sm:pr-32 md:pr-0 mt-12 md:mt-0">
        <motion.div
          className="mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-foreground/80 sm:mb-6 sm:text-sm"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          <span aria-hidden="true" className="h-px w-8 bg-foreground/60 sm:w-10" />
          <span>HEY, I’M</span>
        </motion.div>
        <motion.h1
          className="font-bodoni-moda mb-6 max-w-[8ch] text-6xl font-normal leading-[0.85] tracking-[0.04em] text-foreground text-shadow-lg sm:text-7xl md:mb-8 md:max-w-none md:text-8xl lg:text-[11rem]"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          AAYUSH
          <br />
          SINGH
        </motion.h1>

        <motion.div
          className="my-6 h-[1px] w-full max-w-sm origin-left bg-muted/30 sm:max-w-md md:my-8 md:max-w-2xl"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.p
          className="max-w-md text-base font-light tracking-wide text-muted sm:text-lg md:max-w-2xl md:text-2xl lg:text-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          <span className="text-accent">
            Building 
          </span>
           <span> modern web experiences and intelligent systems.</span>
        </motion.p>
      </div>
    </section>
  );
}
