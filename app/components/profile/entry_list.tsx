import type { ProfileEntry } from "../../content/profile";
import { Localized } from "../localized";

// Deneyim, proje ve eğitim satırları aynı kalıptadır; olmayan alan çizilmez.
export function EntryList({ entries }: { entries: ProfileEntry[] }) {
  return (
    <ul className="entry_list">
      {entries.map((entry) => {
        const title = <Localized inline text={entry.title} />;
        return (
          <li className="entry" key={entry.title.en}>
            <div className="entry_head">
              <h3 className="entry_title">{entry.href ? <a href={entry.href}>{title}</a> : title}</h3>
              {entry.period && <Localized inline className="entry_period" text={entry.period} />}
            </div>
            {entry.detail && (
              <p className="entry_detail">
                {entry.detailHref ? (
                  <a href={entry.detailHref}>
                    <Localized inline text={entry.detail} />
                  </a>
                ) : (
                  <Localized inline text={entry.detail} />
                )}
              </p>
            )}
            {entry.summary && <Localized className="entry_summary" text={entry.summary} />}
          </li>
        );
      })}
    </ul>
  );
}
