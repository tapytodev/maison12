"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { contactData } from "@/data/contact.data";
import { ArrowUpRight } from "lucide-react";

export default function IletisimPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="pt-40 md:pt-56 pb-20 px-6 md:px-12">
          <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-y-10">
            <div className="col-span-12 md:col-span-3">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-[11px] uppercase tracking-[0.32em] text-primary"
              >
                {contactData.eyebrow}
              </motion.p>
            </div>
            <div className="col-span-12 md:col-span-9 md:pl-12">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-[-0.02em] text-foreground"
              >
                <span className="italic font-normal">Bir masa</span>
                <br />
                ayırtın<span className="text-primary">.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.7 }}
                className="mt-10 max-w-xl text-base md:text-lg leading-relaxed text-foreground/70 font-light"
              >
                {contactData.intro}
              </motion.p>
            </div>
          </div>
        </section>

        {/* WhatsApp CTA card */}
        <section className="px-6 md:px-12 pb-20">
          <motion.a
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            href={contactData.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block max-w-[1500px] mx-auto relative overflow-hidden bg-card border border-border hover:border-primary transition-colors duration-700"
          >
            <div className="relative grid grid-cols-12 items-stretch min-h-[280px]">
              <div className="col-span-12 md:col-span-7 p-10 md:p-16 flex flex-col justify-between gap-8">
                <p className="text-[11px] uppercase tracking-[0.32em] text-primary">
                  WhatsApp · Rezervasyon
                </p>
                <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.05] text-foreground">
                  <span className="italic font-normal">Rezervasyon için</span> yazın.
                </h2>
                <div className="flex items-center justify-between gap-6">
                  <span className="text-sm text-foreground/65 font-light">
                    {contactData.whatsapp.sub}
                  </span>
                  <ArrowUpRight
                    size={32}
                    className="text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="hidden md:block col-span-5 relative overflow-hidden">
                <img
                  src={contactData.heroImage}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-card via-card/30 to-transparent" />
              </div>
            </div>
          </motion.a>
        </section>

        {/* Details grid */}
        <section className="py-20 md:py-28 px-6 md:px-12">
          <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-y-16 gap-x-12">
            <div className="col-span-12 md:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.32em] text-primary mb-10">
                Detaylar
              </p>
              <dl className="divide-y divide-border">
                {contactData.details.map((d, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-12 py-6 items-start gap-4"
                  >
                    <dt className="col-span-12 sm:col-span-3 text-[10px] uppercase tracking-[0.28em] text-foreground/55">
                      {d.label}
                    </dt>
                    <dd className="col-span-12 sm:col-span-9">
                      <a
                        href={d.href}
                        target={d.href.startsWith("http") ? "_blank" : undefined}
                        rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="font-serif italic text-2xl md:text-3xl text-foreground hover:text-primary transition-colors duration-500 whitespace-pre-line"
                      >
                        {d.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="col-span-12 md:col-span-5 md:pl-8">
              <p className="text-[11px] uppercase tracking-[0.32em] text-primary mb-10">
                Açılış Saatleri
              </p>
              <ul>
                {contactData.hours.map((h, i) => {
                  const closed = h.time === "Kapalı";
                  return (
                    <li
                      key={i}
                      className="flex items-baseline justify-between border-b border-border py-4"
                    >
                      <span
                        className={`text-base font-light ${
                          closed ? "text-foreground/40" : "text-foreground/85"
                        }`}
                      >
                        {h.day}
                      </span>
                      <span
                        className={`font-serif italic text-lg ${
                          closed ? "text-foreground/40" : "text-primary"
                        }`}
                      >
                        {h.time}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="px-6 md:px-12 pb-32">
          <motion.a
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            href={contactData.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group block max-w-[1500px] mx-auto relative aspect-[21/9] overflow-hidden"
          >
            <img
              src={contactData.mapImage}
              alt="Konum"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between gap-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-foreground/70 mb-3">
                  Konum
                </p>
                <p className="font-serif italic text-3xl md:text-4xl text-foreground">
                  Sofyalı Sk. No: 12 — Beyoğlu
                </p>
              </div>
              <ArrowUpRight
                size={32}
                className="text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 shrink-0"
              />
            </div>
          </motion.a>
        </section>
      </main>
      <Footer />
    </>
  );
}
