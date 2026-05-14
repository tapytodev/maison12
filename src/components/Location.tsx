"use client";

import { motion } from "framer-motion";
import { locationData } from "@/data/location.data";
import { ArrowUpRight } from "lucide-react";

export default function Location() {
  return (
    <section className="relative py-32 md:py-48 px-6 md:px-12">
      <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-y-16 gap-x-12">
        <div className="col-span-12 md:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-[11px] uppercase tracking-[0.32em] text-primary"
          >
            {locationData.eyebrow}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.01em] text-foreground"
          >
            <span className="italic font-normal">Sofyalı</span> Sokak,
            <br />
            No: <span className="text-primary">12</span>
          </motion.h2>

          <div className="mt-12 space-y-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-foreground/50 mb-3">
                Adres
              </p>
              <p className="text-base leading-relaxed text-foreground/85 whitespace-pre-line font-light">
                {locationData.address}
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-foreground/50 mb-4">
                Açılış Saatleri
              </p>
              <ul className="space-y-2.5">
                {locationData.hours.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-baseline justify-between border-b border-border/60 pb-2.5 max-w-sm"
                  >
                    <span className="text-sm text-foreground/85 font-light">
                      {h.day}
                    </span>
                    <span className="font-serif italic text-base text-primary">
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={locationData.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-6 bg-primary text-primary-foreground px-6 py-3.5 text-[11px] uppercase tracking-[0.24em] hover:bg-primary/85 transition-all duration-500"
              >
                Rezervasyon
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500" />
              </a>
              <a
                href={locationData.phoneHref}
                className="inline-flex items-center text-[11px] uppercase tracking-[0.24em] text-foreground/80 hover:text-primary border-b border-foreground/30 hover:border-primary pb-1 w-fit transition-colors duration-500"
              >
                {locationData.phone}
              </a>
            </div>
          </div>
        </div>

        <motion.a
          href={locationData.mapHref}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-7 relative aspect-[4/5] md:aspect-auto md:min-h-[600px] overflow-hidden group"
        >
          <img
            src={locationData.mapImage}
            alt="Konum"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/70" />
          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-foreground/70 mb-2">
                Yol Tarifi
              </p>
              <p className="font-serif italic text-2xl md:text-3xl text-foreground">
                Haritada aç
              </p>
            </div>
            <ArrowUpRight size={28} className="text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
          </div>
        </motion.a>
      </div>
    </section>
  );
}
