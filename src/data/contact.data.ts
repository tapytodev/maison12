export const contactData = {
  eyebrow: "İletişim",
  title: "Bir masa ayırtın.",
  intro:
    "Rezervasyon için en hızlı yol WhatsApp. Telefonu da açıyoruz — servis sırasında biraz geç dönebiliriz, anlayışınız için teşekkürler.",
  whatsapp: {
    label: "Rezervasyon için yazın",
    sub: "WhatsApp · genellikle birkaç dakika içinde",
    href: "https://wa.me/905557778899?text=Maison%2012%20i%C3%A7in%20rezervasyon%20yapmak%20istiyorum",
  },
  details: [
    {
      label: "Telefon",
      value: "0555 777 88 99",
      href: "tel:+905557778899",
    },
    {
      label: "E-posta",
      value: "reservations@maison12.com",
      href: "mailto:reservations@maison12.com",
    },
    {
      label: "Adres",
      value: "Asmalı Mescit, Sofyalı Sokak No: 12\nBeyoğlu / İstanbul",
      href: "https://www.google.com/maps/search/?api=1&query=Sofyal%C4%B1+Sokak+12+Beyo%C4%9Flu",
    },
    {
      label: "Instagram",
      value: "@maison12restaurant",
      href: "https://instagram.com/maison12restaurant",
    },
  ],
  hours: [
    { day: "Salı", time: "18:00 — 24:00" },
    { day: "Çarşamba", time: "18:00 — 24:00" },
    { day: "Perşembe", time: "18:00 — 24:00" },
    { day: "Cuma", time: "18:00 — 24:00" },
    { day: "Cumartesi", time: "18:00 — 24:00" },
    { day: "Pazar", time: "Kapalı" },
    { day: "Pazartesi", time: "Kapalı" },
  ],
  mapImage:
    "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=1600&q=85",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Sofyal%C4%B1+Sokak+12+Beyo%C4%9Flu",
  heroImage:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85",
} as const;
