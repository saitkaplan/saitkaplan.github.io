import { footerCopy } from "../content/site_copy";
import { siteLinks } from "../data/links";
import { Localized } from "./localized";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer_row">
        <span>
          © 2026-2027 Sait Kaplan. <Localized inline text={footerCopy.rights} />
        </span>
        <span className="footer_links">
          {siteLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </span>
      </div>
      <Localized className="footer_note" text={footerCopy.privacy} />
    </footer>
  );
}
