export const LANG_KEY = "sk_lang";

export type Lang = "auto" | "en" | "tr";
export type ActiveLang = "en" | "tr";

const langs: readonly Lang[] = ["auto", "en", "tr"];

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

export function readStoredLang(): Lang {
  const stored = localStorage.getItem(LANG_KEY);
  return stored !== null && isLang(stored) ? stored : "auto";
}

export function effectiveLang(lang: Lang, navigatorLanguage: string): ActiveLang {
  if (lang !== "auto") return lang;
  return navigatorLanguage.toLowerCase().startsWith("tr") ? "tr" : "en";
}

// Neden: dilin asıl kaydı localStorage'dadır; React durumuna kopyalanmaz,
// useSyncExternalStore ile dinlenir.

const listeners = new Set<() => void>();

export function subscribeLang(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function storeLang(next: Lang): void {
  localStorage.setItem(LANG_KEY, next);
  // Hangi dilin görüneceğini base.css html[lang]'den okur.
  document.documentElement.lang = effectiveLang(next, navigator.language);
  for (const listener of listeners) listener();
}

// Kısıt: ön derlemede localStorage yoktur; değer, sunulan sayfadaki
// <html lang="en"> ile aynı olmalı.
export function serverLang(): Lang {
  return "auto";
}

// Kısıt: <head>'e gömülür (app/root.tsx), dil ilk çizimden önce seçilir.
// Paketlerden önce koştuğu için bu dosyadan içe aktaramaz; yukarıdaki
// mantıkla elle eş tutulur.
export const langBootScript = `(function () {
  var lang = localStorage.getItem(${JSON.stringify(LANG_KEY)}) || "auto";
  var effective = lang === "auto" ? (navigator.language.toLowerCase().indexOf("tr") === 0 ? "tr" : "en") : lang;
  document.documentElement.lang = effective;
})();`;
