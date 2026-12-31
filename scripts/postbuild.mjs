// Derlemeden sonra koşar: 404.html'i kurar, çıktıyı denetler.
import { access, copyFile, constants } from "node:fs/promises";
import { rm } from "node:fs/promises";

const outDir = "build/client";

async function exists(path) {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

const notFoundSrc = `${outDir}/404/index.html`;
const notFoundDest = `${outDir}/404.html`;

if (!(await exists(notFoundSrc))) {
  throw new Error(`postbuild: beklenen dosya yok: ${notFoundSrc}`);
}
await copyFile(notFoundSrc, notFoundDest);
console.log(`postbuild: ${notFoundSrc} -> ${notFoundDest} kopyalandı`);

// Neden: ikisi eksikse alan adı ya da Jekyll ayarı yayında sessizce bozulur;
// derleme burada durur.
for (const required of [`${outDir}/CNAME`, `${outDir}/.nojekyll`]) {
  if (!(await exists(required))) {
    throw new Error(`postbuild: kritik dosya build çıktısında yok: ${required}`);
  }
  console.log(`postbuild: doğrulandı — ${required}`);
}

const spaFallback = `${outDir}/__spa-fallback.html`;
if (await exists(spaFallback)) {
  await rm(spaFallback);
  console.log(`postbuild: ${spaFallback} kaldırıldı (kullanılmıyor)`);
}
