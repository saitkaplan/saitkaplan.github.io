import { printCopy } from "../content/site_copy";
import { Localized } from "./localized";

// Tarayıcının yazdırma penceresini açar; PDF olarak kaydetme de oradadır.
export function PrintButton() {
  return (
    <button type="button" className="print_button" onClick={() => window.print()}>
      <Localized inline text={printCopy.button} />
    </button>
  );
}
