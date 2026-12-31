import type { ReactNode } from "react";
import type { LocalizedText } from "../../content/site_copy";
import { Localized } from "../localized";

interface ProfileSectionProps {
  title: LocalizedText;
  /** Menünün bağlandığı bölümlerde verilir. */
  id?: string;
  children: ReactNode;
}

export function ProfileSection({ title, id, children }: ProfileSectionProps) {
  return (
    <section className="profile_section" id={id}>
      <h2 className="section_title">
        <Localized inline text={title} />
      </h2>
      {children}
    </section>
  );
}
