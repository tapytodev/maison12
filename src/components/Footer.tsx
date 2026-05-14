import Link from "next/link";
import { footerData } from "@/data/footer.data";

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 pt-24 pb-10">
        <div className="grid grid-cols-12 gap-y-12 gap-x-8 mb-20">
          <div className="col-span-12 md:col-span-6">
            <p className="font-serif italic text-4xl md:text-5xl text-foreground">
              {footerData.brand}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-foreground/65 font-light">
              {footerData.tagline}
            </p>
          </div>

          {footerData.columns.map((col, i) => (
            <div
              key={i}
              className="col-span-6 sm:col-span-4 md:col-span-2"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-primary mb-5">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.items.map((item, j) =>
                  item.href ? (
                    <li key={j}>
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm text-foreground/75 hover:text-primary transition-colors duration-500 font-light"
                      >
                        {item.label}
                      </a>
                    </li>
                  ) : (
                    <li key={j} className="text-sm text-foreground/75 font-light">
                      {item.label}
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/60 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-foreground/50">
          <p>© {new Date().getFullYear()} {footerData.brand}</p>
          <p>
            Powered by{" "}
            <Link
              href="https://tapy.to"
              target="_blank"
              rel="noopener"
              className="hover:text-primary transition-colors"
            >
              tapy.to
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
