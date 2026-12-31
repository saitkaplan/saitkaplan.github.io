// Arayüz metinleri, her biri {en, tr} çifti. Sayfanın içeriği profile.ts'tedir.

export interface LocalizedText {
  en: string;
  tr: string;
}

export const metaCopy = {
  title: { en: "Sait Kaplan", tr: "Sait Kaplan" },
  description: {
    en: "Sait Kaplan: game and app developer, electrical-electronics engineer, IT support. Experience, projects and contact.",
    tr: "Sait Kaplan: oyun ve uygulama geliştiricisi, elektrik-elektronik mühendisi, BT destek. Deneyim, projeler ve iletişim.",
  },
  notFoundTitle: { en: "404 — Sait Kaplan", tr: "404 — Sait Kaplan" },
  notFoundDescription: {
    en: "The page you're looking for doesn't exist.",
    tr: "Aranan sayfa bulunamadı.",
  },
} satisfies Record<string, LocalizedText>;

export const comingSoonCopy = {
  label: { en: "Coming soon", tr: "Yakında" },
} satisfies Record<string, LocalizedText>;

export const navCopy = {
  sections: { en: "Sections", tr: "Bölümler" },
  skip: { en: "Skip to content", tr: "İçeriğe geç" },
  language: { en: "Language", tr: "Dil" },
} satisfies Record<string, LocalizedText>;

// Menü ve bölüm başlıkları aynı metni kullanır.
export const sectionCopy = {
  about: { en: "About", tr: "Hakkımda" },
  experience: { en: "Experience", tr: "Deneyim" },
  work: { en: "Projects", tr: "Projeler" },
  other: { en: "Other Projects", tr: "Diğer Projeler" },
  education: { en: "Education", tr: "Eğitim" },
  skills: { en: "Skills", tr: "Yetenekler" },
  contact: { en: "Contact", tr: "İletişim" },
} satisfies Record<string, LocalizedText>;

export const printCopy = {
  button: { en: "PDF Copy", tr: "PDF Çıktı" },
} satisfies Record<string, LocalizedText>;

export const footerCopy = {
  rights: { en: "All rights reserved.", tr: "Tüm hakları saklıdır." },
  privacy: {
    en: "This site uses no cookies and collects no visitor data; the language choice is kept only in the browser. It is hosted on GitHub Pages, and GitHub logs visitors' IP addresses for security.",
    tr: "Bu site çerez kullanmaz, ziyaretçi verisi toplamaz; dil seçimi yalnızca tarayıcıda saklanır. Site GitHub Pages'te barındırılır, GitHub ziyaretçilerin IP adresini güvenlik amacıyla kaydeder.",
  },
} satisfies Record<string, LocalizedText>;

export const notFoundCopy = {
  heading: { en: "404 — Page not found", tr: "404 — Sayfa bulunamadı" },
  back: { en: "Home page", tr: "Ana sayfa" },
} satisfies Record<string, LocalizedText>;
