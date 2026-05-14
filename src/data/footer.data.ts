export const footerData = {
  brand: "Maison 12",
  tagline: "Mevsimin masada — Asmalı Mescit, Beyoğlu.",
  columns: [
    {
      title: "Ziyaret",
      items: [
        { label: "Sofyalı Sk. No: 12", href: "/iletisim" },
        { label: "Beyoğlu / İstanbul", href: "/iletisim" },
      ],
    },
    {
      title: "Saatler",
      items: [
        { label: "Salı — Cumartesi", href: "" },
        { label: "18:00 — 24:00", href: "" },
      ],
    },
    {
      title: "İletişim",
      items: [
        { label: "0555 777 88 99", href: "tel:+905557778899" },
        { label: "reservations@maison12.com", href: "mailto:reservations@maison12.com" },
        { label: "@maison12restaurant", href: "https://instagram.com/maison12restaurant" },
      ],
    },
  ],
} as const;
