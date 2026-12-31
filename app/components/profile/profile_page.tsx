import { about, education, experience, headline, otherProjects, projects, skills } from "../../content/profile";
import { sectionCopy } from "../../content/site_copy";
import { profileLinks } from "../../data/links";
import { homeSectionId, mainContentId, siteUrl } from "../../lib/paths";
import { Localized } from "../localized";
import { EntryList } from "./entry_list";
import { ProfileSection } from "./profile_section";
import "../../styles/profile.css";
import "../../styles/print.css";

export function ProfilePage() {
  return (
    <main className="profile" id={mainContentId} tabIndex={-1}>
      <header className="profile_header">
        <h1 className="profile_name">Sait Kaplan</h1>
        <div className="profile_rule" aria-hidden="true" />
        <ul className="profile_headline">
          {headline.map((role) => (
            <li key={role.en}>
              <Localized inline text={role} />
            </li>
          ))}
        </ul>
        {/* Baskıda iletişim adresleri açık yazılır, adın altında durur. */}
        <ul className="print_only print_contact">
          {[siteUrl, ...profileLinks.map((link) => link.href)].map((url) => (
            <li key={url}>
              <a href={url}>{url.replace("https://", "")}</a>
            </li>
          ))}
        </ul>
      </header>

      <ProfileSection title={sectionCopy.about} id={homeSectionId.about}>
        {about.map((paragraph) => (
          <Localized key={paragraph.en} className="profile_text" text={paragraph} />
        ))}
      </ProfileSection>
      <ProfileSection title={sectionCopy.experience} id={homeSectionId.experience}>
        <EntryList entries={experience} />
      </ProfileSection>
      <ProfileSection title={sectionCopy.work} id={homeSectionId.work}>
        <EntryList entries={projects} />
      </ProfileSection>
      <ProfileSection title={sectionCopy.other}>
        <EntryList entries={otherProjects} />
      </ProfileSection>
      <ProfileSection title={sectionCopy.education}>
        <EntryList entries={education} />
      </ProfileSection>
      <ProfileSection title={sectionCopy.skills}>
        <EntryList entries={skills} />
      </ProfileSection>
      <ProfileSection title={sectionCopy.contact} id={homeSectionId.contact}>
        <ul className="contact_list">
          {profileLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} rel="me">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </ProfileSection>
    </main>
  );
}
