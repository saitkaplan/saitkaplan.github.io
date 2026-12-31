import type { ElementType, ReactNode } from "react";
import type { LocalizedText } from "../content/site_copy";

interface LocalizedProps {
  text: LocalizedText;
  /** Her dil için bir kez çizilen öğe; verilmezse <p>. */
  as?: ElementType;
  /** Blok yerine satır içi görünürlük sınıfları (en_inline, tr_inline). */
  inline?: boolean;
  className?: string;
  children?: ReactNode;
}

// Neden: iki dil birlikte çizilir, base.css yalnızca <html lang>'e uyanı
// gösterir; dil ilk çizimden önce başlangıç betiğiyle seçilir.
export function Localized({ text, as, inline = false, className, children }: LocalizedProps) {
  const Tag: ElementType = as ?? (inline ? "span" : "p");
  const suffix = inline ? "inline" : "content";
  const base = className ? `${className} ` : "";
  return (
    <>
      <Tag className={`${base}en_${suffix}`}>
        {text.en}
        {children}
      </Tag>
      <Tag className={`${base}tr_${suffix}`}>
        {text.tr}
        {children}
      </Tag>
    </>
  );
}

// Tek metin alabilen öznitelikler için (aria-label, title).
export function bilingualLabel(text: LocalizedText): string {
  return `${text.en} / ${text.tr}`;
}
