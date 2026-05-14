"use client";

import { motion } from "framer-motion";
import { philosophyData } from "@/data/philosophy.data";

export default function Philosophy() {
  return (
    <section className="relative py-32 md:py-48 px-6 md:px-12">
      <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-y-12">
        <div className="col-span-12 md:col-span-3">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-[11px] uppercase tracking-[0.32em] text-primary"
          >
            {philosophyData.eyebrow}
          </motion.p>
        </div>

        <div className="col-span-12 md:col-span-9 md:pl-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.01em] text-foreground max-w-4xl"
          >
            {philosophyData.title.split(",").map((part, i, arr) => (
              <span key={i}>
                {i === arr.length - 1 ? (
                  <span className="italic font-normal text-primary/90">
                    {part}
                  </span>
                ) : (
                  <>{part},</>
                )}
              </span>
            ))}
          </motion.h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-4xl">
            {philosophyData.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: 0.2 + i * 0.15 }}
                className="text-base md:text-lg leading-relaxed text-foreground/75 font-light"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 flex items-center gap-4"
          >
            <span className="block w-12 h-px bg-primary" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-foreground/60">
              {philosophyData.signature}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
