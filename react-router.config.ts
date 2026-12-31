import type { Config } from "@react-router/dev/config";
import { contentPaths } from "./app/lib/paths";

export default {
  // Bütünüyle statik: GitHub Pages yalnızca dosya sunar.
  ssr: false,
  async prerender() {
    // Neden: site haritası da derlenen dosyalardan çıkar, sayfa listesi
    // ayrışmaz. /404 GitHub Pages'in hata sayfasıdır, haritaya girmez.
    return [...contentPaths(), "/404"];
  },
} satisfies Config;
