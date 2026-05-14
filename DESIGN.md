---
version: 1
name: Maison 12 — Editorial Bistro
description: Sinematik, editorial bir bistro estetiği. Koyu yeşil zemin, krem ve altın aksanlar, klasik serif başlık + zarif sans-serif metin. Gastronomi dergisi hissi.
colors:
  primary: "#B8935E"
  secondary: "#F5EFE3"
  tertiary: "#3A4A42"
  neutral: "#8A8276"
  surface: "#0E1F1A"
  surface-muted: "#16261F"
  on-surface: "#F5EFE3"
  on-surface-muted: "#B8B0A0"
  outline: "#2A3A33"
  error: "#C45844"
typography:
  display-lg:
    family: "Cormorant Garamond"
    weight: 500
    size: "5rem"
    line-height: "1.05"
    letter-spacing: "-0.02em"
  headline-lg:
    family: "Cormorant Garamond"
    weight: 500
    size: "3rem"
    line-height: "1.1"
    letter-spacing: "-0.01em"
  headline-md:
    family: "Cormorant Garamond"
    weight: 500
    size: "2rem"
    line-height: "1.2"
  body-lg:
    family: "Inter"
    weight: 300
    size: "1.125rem"
    line-height: "1.7"
  body-md:
    family: "Inter"
    weight: 300
    size: "1rem"
    line-height: "1.65"
  label-md:
    family: "Inter"
    weight: 400
    size: "0.75rem"
    line-height: "1.4"
    letter-spacing: "0.18em"
rounded:
  sm: "2px"
  md: "4px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "4rem"
  xl: "8rem"
---

## Overview
Maison 12 modern bir bistro. Site bir gastronomi dergisinin açılış sayfası gibi okunur: bol nefes alanı, büyük editorial fotoğraflar, klasik serif başlıklar, küçük caps etiketler. Soğuk değil — sıcak, sofistike, davetkar.

## Colors
Koyu yeşil zemin (`surface #0E1F1A`) bir orman/zeytin tonu — antrasit kadar sert değil. Krem (`secondary #F5EFE3`) metin ve aksiyon ışığı için. Altın (`primary #B8935E`) sadece vurgu: ince çizgiler, etiketler, hover. Olive-grey (`tertiary #3A4A42`) ikinci yüzey için.

## Typography
**Cormorant Garamond** — Garalde/geçiş serifi, didone'a yakın zarif kontrast. Başlıklar için italic varyantlar da kullanılır. **Inter** light/regular — metin, etiket, navigasyon. Etiketler `tracking-[0.18em] uppercase text-xs`.

## Layout
12 sütunlu editorial grid. Hero **split** veya **full-bleed band**: solda büyük serif slogan + sağda tam yükseklik fotoğraf, ya da arkada düşük opaklıkta yemek fotoğrafı + öne çıkmış serif başlık. Bölümler asimetrik, sayfa numarası/bölüm etiketi gibi küçük detaylar. Bol whitespace.

## Elevation & Depth
**Shadow yok.** Derinlik için: ince `1px` altın veya outline border, fotoğraf gradient overlay, opacity katmanları. Kart yok — sayfa düz akar.

## Shapes
Köşeler neredeyse keskin (`2-4px`). Görseller bazen tam köşeli, bazen yumuşak `8px`. Butonlar dikdörtgen, ince border, hover'da altın dolgu.

## Do's and Don'ts
**Do:** Büyük editorial fotoğraflar, italic serif vurgular, küçük caps bölüm etiketleri, bol whitespace, yavaş fade/parallax animasyonlar, doku ağırlıklı imgeler (keten, ahşap, porselen, yemek detay).
**Don't:** Çatal-bıçak ikonları, şef silüetleri, neon renkler, drop shadow, parlak gradient, hızlı/zıplayan animasyon, üç eşit özellik kartı, ortalanmış buton yığını.
