"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { aboutData } from "@/data/about.data";

export default function HakkimizdaPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Page hero */}
        <section className="pt-40 md:pt-56 pb-20 md:pb-32 px-6 md:px-12">
          <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-y-10">
            <div className="col-span-12 md:col-span-3">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-[11px] uppercase tracking-[0.32em] text-primary"
              >
                {aboutData.eyebrow}
              </motion.p>
            </div>
            <div className="col-span-12 md:col-span-9 md:pl-12">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-[-0.02em] text-foreground max-w-5xl"
              >
                <span className="italic font-normal">On iki</span> sandalyelik bir{" "}
                <span className="text-primary">hikaye.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.7 }}
                className="mt-12 max-w-2xl text-lg md:text-xl leading-relaxed text-foreground/70 font-light"
              >
                {aboutData.intro}
              </motion.p>
            </div>
          </div>
        </section>

        {/* Story — split */}
        <section className="py-20 md:py-32 px-6 md:px-12">
          <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-y-16 gap-x-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-12 md:col-span-6 relative aspect-[4/5] overflow-hidden"
            >
              <img
                src={aboutData.story.image}
                alt="Salon"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
            <div className="col-span-12 md:col-span-6 md:pl-8">
              <p className="text-[11px] uppercase tracking-[0.32em] text-primary">
                {aboutData.story.eyebrow}
              </p>
              <h2 className="mt-6 font-serif text-3xl md:text-5xl leading-[1.1] tracking-[-0.01em] text-foreground">
                <span className="italic">{aboutData.story.title}</span>
              </h2>
              <div className="mt-10 space-y-6">
                {aboutData.story.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-base md:text-lg leading-relaxed text-foreground/75 font-light"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-card/40">
          <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-y-12">
            <div className="col-span-12 md:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.32em] text-primary">
                {aboutData.philosophy.eyebrow}
              </p>
            </div>
            <div className="col-span-12 md:col-span-9 md:pl-12">
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-[-0.01em] text-foreground max-w-4xl">
                <span className="italic font-normal text-primary/90">Az şey,</span>{" "}
                iyi yapıldığında çoktur.
              </h2>
              <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                {aboutData.philosophy.paragraphs.map((p, i) => (
                  <div key={i}>
                    <span className="block w-8 h-px bg-primary mb-6" />
                    <p className="text-base leading-relaxed text-foreground/75 font-light">
                      {p}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Space images */}
        <section className="py-20 md:py-32 px-6 md:px-12">
          <div className="max-w-[1500px] mx-auto">
            <div className="grid grid-cols-12 gap-4 md:gap-6">
              {aboutData.spaceImages.map((img, i) => {
                const layout = [
                  "col-span-12 md:col-span-7 aspect-[16/10]",
                  "col-span-12 md:col-span-5 aspect-[4/5]",
                  "col-span-12 md:col-span-5 aspect-[4/5]",
                  "col-span-12 md:col-span-7 aspect-[16/10]",
                ];
                return (
                  <motion.figure
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 1.4, delay: i * 0.1 }}
                    className={`group relative overflow-hidden ${layout[i]}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60" />
                    <figcaption className="absolute bottom-4 left-4 right-4 text-[10px] uppercase tracking-[0.24em] text-foreground/85">
                      {img.caption}
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
