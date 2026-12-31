// Neden: site içi yollar sondaki eğik çizgiyle burada kurulur; GitHub Pages
// çizgisiz yolda her ziyaretçiyi bir kez daha yönlendirir (301).

export const homePath = "/";

// Ana sayfanın menüde bağlantısı olan bölümleri, sayfadaki sırayla.
export const homeSections = ["about", "experience", "work", "contact"] as const;
export type HomeSection = (typeof homeSections)[number];

export const homeSectionId = {
  about: "about",
  experience: "experience",
  work: "work",
  contact: "contact",
} as const satisfies Record<HomeSection, string>;

export function homeSectionPath(section: HomeSection): string {
  return `${homePath}#${homeSectionId[section]}`;
}

// Kısıt: ön derlenen sayfalar bunlardır (ve /404). Yeni sayfa buraya ve
// app/routes.ts'e tek tek eklenir; her adresi yakalayan rota 404'ü bozar.
export function contentPaths(): string[] {
  return [homePath];
}

// Yayındaki alan adı; kaydı public/CNAME.
export const siteUrl = "https://saitkaplan.com";

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path}`;
}

// "İçeriğe geç" bağlantısının hedefi: her sayfanın <main> öğesindedir.
export const mainContentId = "main_content";
