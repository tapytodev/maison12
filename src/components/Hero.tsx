"use client";

import { motion } from "framer-motion";
import { heroData } from "@/data/hero.data";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background image, slowly fading in */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={heroData.image}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/55 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/30" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-[1500px] mx-auto px-6 md:px-12 min-h-screen flex flex-col">
        <div className="flex-1 grid grid-cols-12 items-end pb-20 md:pb-32 pt-40">
          <div className="col-span-12 md:col-span-8 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="text-[11px] uppercase tracking-[0.32em] text-primary mb-8"
            >
              {heroData.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[16vw] md:text-[9vw] lg:text-[8rem] leading-[0.95] tracking-[-0.02em] text-foreground"
            >
              <span className="italic font-normal">Mevsimin</span>
              <br />
              <span>masada</span>
              <span className="text-primary">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 1.4 }}
              className="mt-10 md:mt-14 max-w-md text-base md:text-lg leading-relaxed text-foreground/75 font-light"
            >
              {heroData.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 1.7 }}
              className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              <a
                href={heroData.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-6 bg-primary text-primary-foreground px-7 py-4 text-[11px] uppercase tracking-[0.24em] hover:bg-primary/85 transition-all duration-500"
              >
                {heroData.primaryCta.label}
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500" />
              </a>
              <a
                href={heroData.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-6 border border-foreground/30 text-foreground px-7 py-4 text-[11px] uppercase tracking-[0.24em] hover:border-primary hover:text-primary transition-all duration-500"
              >
                {heroData.secondaryCta.label}
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom caption rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          className="border-t border-foreground/15 py-6 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-foreground/60"
        >
          <span>{heroData.imageCaption}</span>
          <span className="hidden md:inline">Asmalı Mescit · Beyoğlu</span>
          <span>Est. 2019</span>
        </motion.div>
      </div>
    </section>
  );
}
