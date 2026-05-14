export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Maison 12',
  title: 'Maison 12 — Modern Bistro · Beyoğlu',
  titleTemplate: '%s · Maison 12',
  description:
    'Asmalı Mescit\'te modern bir bistro. Mevsimsel mutfak, zarif bir atmosfer ve özenle seçilmiş şarap listesi. Rezervasyon için bize ulaşın.',
  keywords: [
    'maison 12',
    'beyoğlu bistro',
    'asmalı mescit restoran',
    'modern bistro istanbul',
    'mevsimsel mutfak',
    'şarap listesi',
    'rezervasyon beyoğlu',
  ],
  siteUrl: 'https://maison12.tapy.dev',
  locale: 'tr_TR',
  author: 'Maison 12',
  themeColor: '#0E1F1A',
  twitter: {
    card: 'summary_large_image',
  },
  organization: {
    name: 'Maison 12',
    logo: '/icon',
    description: 'Asmalı Mescit\'te modern bistro — mevsimin masada.',
    sameAs: ['https://instagram.com/maison12restaurant'],
    contact: {
      email: 'reservations@maison12.com',
      telephone: '+905557778899',
      address: 'Asmalı Mescit, Sofyalı Sokak No:12, Beyoğlu / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
