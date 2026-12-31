import { ComingSoon } from "../components/coming_soon";
import { ProfilePage } from "../components/profile/profile_page";
import { metaCopy } from "../content/site_copy";
import { homePath } from "../lib/paths";
import { buildMeta } from "../lib/seo";
import { showFullSite } from "../lib/site_config";
import { usePageTitle } from "../lib/use_page_title";

export function meta() {
  return buildMeta({ path: homePath, title: metaCopy.title.en, description: metaCopy.description.en });
}

export default function Home() {
  usePageTitle(metaCopy.title, metaCopy.description);
  return showFullSite ? <ProfilePage /> : <ComingSoon />;
}
