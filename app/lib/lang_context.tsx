import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import {
  effectiveLang,
  readStoredLang,
  serverLang,
  storeLang,
  subscribeLang,
  type ActiveLang,
  type Lang,
} from "./lang";

interface LangContextValue {
  /** Kayıtlı seçim ("auto" tarayıcıyı izler). */
  lang: Lang;
  /** Ekranda görünen dil. */
  active: ActiveLang;
  setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextValue | null>(null);

function readActiveLang(): ActiveLang {
  return effectiveLang(readStoredLang(), navigator.language);
}

// Kısıt: ön derlenen sayfa İngilizcedir; ilk çizim "en" ile başlar, gerçek
// dil sonra gelir. İlk çizimde navigator okunursa iki taraf uyuşmaz.
function serverActiveLang(): ActiveLang {
  return "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, readStoredLang, serverLang);
  const active = useSyncExternalStore(subscribeLang, readActiveLang, serverActiveLang);
  return <LangContext.Provider value={{ lang, active, setLang: storeLang }}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (ctx === null) {
    throw new Error("useLang must be used within a LangProvider");
  }
  return ctx;
}
