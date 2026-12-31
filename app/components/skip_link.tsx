import { navCopy } from "../content/site_copy";
import { mainContentId } from "../lib/paths";
import { Localized } from "./localized";

// Her sayfanın ilk odaklanılan öğesi: klavyeyle gezen menüyü atlar.
export function SkipLink() {
  return (
    <a className="skip_link" href={`#${mainContentId}`}>
      <Localized inline text={navCopy.skip} />
    </a>
  );
}
