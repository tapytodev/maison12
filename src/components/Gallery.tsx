"use client";

import { motion } from "framer-motion";
import { galleryData } from "@/data/gallery.data";

const spanClass = (s: string) => {
  switch (s) {
    case "tall":
      return "col-span-12 md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto md:h-[700px]";
    case "wide":
      return "col-span-12 md:col-span-7 aspect-[16/10]";
    case "small":
      return "col-span-6 md:col-span-3 aspect-[4/5]";
    default:
      return "col-span-12 md:col-span-6 aspect-[4/3]";
  }
};

export default function Gallery() {
  return (
    <section className="relative py-32 md:py-48 px-6 md:px-12 bg-card/40">
      <div className="max-w-[1500px] mx-auto">
        <div className="grid grid-cols-12 gap-y-12 mb-20">
          <div className="col-span-12 md:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="text-[11px] uppercase tracking-[0.32em] text-primary"
            >
              {galleryData.eyebrow}
            </motion.p>
          </div>
          <div className="col-span-12 md:col-span-9 md:pl-12">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.01em] text-foreground max-w-3xl"
            >
              <span className="italic font-normal text-primary/90">On iki</span>{" "}
              sandalye, bir bar, sıcak bir ışık.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-foreground/70 font-light"
            >
              {galleryData.intro}
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {galleryData.images.map((img, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 1.4,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden ${spanClass(img.span)}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
              <figcaption className="absolute bottom-4 left-4 right-4 text-[10px] uppercase tracking-[0.24em] text-foreground/85">
                {img.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
