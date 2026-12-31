import { useLocation } from "react-router";
import { navCopy, sectionCopy } from "../content/site_copy";
import { homePath, homeSectionPath, homeSections } from "../lib/paths";
import { LangSwitch } from "./lang_switch";
import { bilingualLabel, Localized } from "./localized";
import { PrintButton } from "./print_button";

export function Nav() {
  const { pathname } = useLocation();
  return (
    <header className="nav">
      <div className="nav_inner">
        <a className="nav_name" href={homePath}>
          Sait Kaplan
        </a>
        <nav className="nav_links" aria-label={bilingualLabel(navCopy.sections)}>
          {homeSections.map((section) => (
            <a key={section} href={homeSectionPath(section)}>
              <Localized inline text={sectionCopy[section]} />
            </a>
          ))}
        </nav>
        <div className="nav_controls">
          {/* 404 sayfasında çıktısı alınacak bir şey yoktur. */}
          {pathname === homePath && <PrintButton />}
          <LangSwitch />
        </div>
      </div>
    </header>
  );
}
