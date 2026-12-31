// Ana sayfanın içeriği: özgeçmiş ve projeler.
import type { LocalizedText } from "./site_copy";

export interface ProfileEntry {
  title: LocalizedText;
  /** Kurum ya da kullanılan teknolojiler. */
  detail?: LocalizedText;
  detailHref?: string;
  period?: LocalizedText;
  summary?: LocalizedText;
  href?: string;
}

const same = (text: string): LocalizedText => ({ en: text, tr: text });
const since = (year: number): LocalizedText => ({ en: `${year} – present`, tr: `${year} – devam ediyor` });

export const headline: LocalizedText[] = [
  { en: "Game and App Developer", tr: "Oyun ve Uygulama Geliştiricisi" },
  { en: "Electrical-Electronics Engineer", tr: "Elektrik-Elektronik Mühendisi" },
  { en: "IT Support", tr: "BT Destek" },
];

export const about: LocalizedText[] = [
  {
    en: "I am an Electrical-Electronics Engineering graduate, building my career around software, algorithms and system design. I see my work not just as a living but as a passion. I enjoy turning ideas into apps and games that work and last.",
    tr: "Elektrik-Elektronik Mühendisliği mezunuyum; kariyerimi yazılım, algoritma ve sistem tasarımı üzerine şekillendiriyorum. Yaptığım işi yalnızca bir geçim kaynağı değil, bir tutku olarak görüyorum. Fikirleri çalışan, yaşayan uygulamalara ve oyunlara dönüştürmeyi seviyorum.",
  },
  {
    en: "I develop my mobile game and app projects under the name Neawe Forge and handle the whole process myself, from design to store release. On the IT side, I support users and solve hardware and software problems. In both, I work step by step with a focus on solutions, and I strive to find lasting fixes rather than quick patches and to build things that keep working reliably for a long time.",
    tr: "Mobil oyun ve uygulama projelerimi Neawe Forge adını verdiğim çatı altında geliştiriyor, tasarımdan mağaza yayınına kadar bütün süreci kendim yürütüyorum. BT tarafında ise kullanıcı desteği veriyor, donanım ve yazılım sorunlarını çözüyorum. İki işte de sorunlara adım adım, çözüm odaklı yaklaşıyor; geçici çareler yerine kalıcı çözümler bulmaya ve uzun süre güvenle çalışan işler ortaya koymaya çabalıyorum.",
  },
];

export const experience: ProfileEntry[] = [
  {
    title: { en: "Independent Developer", tr: "Bağımsız Geliştirici" },
    detail: same("Neawe Forge"),
    period: since(2025),
    summary: {
      en: "Mobile game and app development: design, code, testing, store release and updates.",
      tr: "Mobil oyun ve uygulama geliştirme: tasarım, kod, test, mağaza yayını ve güncellemeler.",
    },
    detailHref: "https://neaweforge.com/",
  },
  {
    title: { en: "IT Support", tr: "BT Destek" },
    detail: same("KIRGAZ"),
    detailHref: "https://www.kirgaz.com.tr/",
    period: since(2025),
    summary: {
      en: "End-user support, hardware and software troubleshooting, system setup.",
      tr: "Son kullanıcı desteği, donanım ve yazılım sorunlarının giderilmesi, sistem kurulumu.",
    },
  },
  {
    title: { en: "Reserve Officer", tr: "Yedek Subay" },
    detail: { en: "Turkish Military Academy · Platoon Leader", tr: "Kara Harp Okulu · Takım Komutanı" },
    detailHref: "https://kho.msu.edu.tr/",
    period: same("2022 – 2023"),
    summary: {
      en: "Platoon leader and protocol officer at one of Ankara's largest conference halls. Planned and ran official events attended at ministerial level. My habits of planning and crisis management took shape here.",
      tr: "Ankara'nın en büyük konferans salonlarından birinde takım komutanlığı ve protokol görevi. Bakan düzeyinde katılımlı resmî etkinliklerin planlanması ve yönetimi. Planlı çalışma ve kriz yönetimi alışkanlığımın temeli burada atıldı.",
    },
  },
];

export const projects: ProfileEntry[] = [
  {
    title: same("Words & Hammers"),
    detail: same("Flutter · Dart · Flame"),
    summary: {
      en: "A word game where you find words among the letters and break the extra ones with hammers. On the App Store and Google Play in Türkiye.",
      tr: "Harflerin arasından kelimeleri bulup fazlalıkları çekiçle kırdığın kelime oyunu. App Store ve Google Play'de.",
    },
    href: "https://neaweforge.com/words_and_hammers/",
  },
  {
    title: same("DowNowder"),
    detail: same("Kotlin · Android"),
    summary: {
      en: "A small tool that adds a save-to-gallery option to Android's share menu and asks for no permissions.",
      tr: "Android'in paylaşım menüsüne \"Galeriye Kaydet\" seçeneği ekleyen, hiçbir izin istemeyen küçük bir araç.",
    },
    href: "https://github.com/saitkaplan/downowder",
  },
  {
    title: same("CV Creator"),
    detail: same("React · Vite"),
    summary: {
      en: "A free CV builder that runs in the browser. The data stays in the user's own browser.",
      tr: "Tarayıcıda çalışan ücretsiz CV oluşturucu. Veriler kullanıcının kendi tarayıcısında kalır.",
    },
    href: "https://github.com/saitkaplan/cvcreator",
  },
  {
    title: same("The Raven Language"),
    detail: same("Python · Tkinter"),
    summary: {
      en: "My first large project: an English-Turkish vocabulary and phrase trainer.",
      tr: "İlk büyük projem: İngilizce-Türkçe kelime ve kalıp cümle çalışma uygulaması.",
    },
    href: "https://github.com/saitkaplan/theravenlanguage",
  },
];

export const otherProjects: ProfileEntry[] = [
  {
    title: same("Corrupted Island"),
    detail: same("Elder Root Software · Flutter · Dart"),
    period: same("2024 – 2025"),
    summary: {
      en: "A story game driven by choices, with turn-based combat. The idea and most of the development are mine.",
      tr: "Seçimlerle ilerleyen, sıra tabanlı savaşları olan hikâye oyunu. Fikri ve geliştirmesinin büyük bölümü bana ait.",
    },
    href: "https://play.google.com/store/apps/details?id=com.elder_root.corrupted_island_android",
  },
  {
    title: same("Raven Language"),
    detail: same("Elder Root Software · Flutter · Dart"),
    period: same("2024"),
    summary: {
      en: "A language app that teaches words through small games. My first mobile app, developed together in a team of two.",
      tr: "Kelimeleri küçük oyunlarla öğreten dil uygulaması. İlk mobil uygulamam; iki kişilik ekipte birlikte geliştirdik.",
    },
    href: "https://play.google.com/store/apps/details?id=com.elder_root.raven_language",
  },
];

export const education: ProfileEntry[] = [
  {
    title: { en: "B.Sc. in Electrical-Electronics Engineering", tr: "Elektrik-Elektronik Mühendisliği, Lisans" },
    detail: { en: "Erciyes University", tr: "Erciyes Üniversitesi" },
    period: same("2017 – 2021"),
  },
];

export const skills: ProfileEntry[] = [
  {
    title: { en: "Software", tr: "Yazılım" },
    summary: {
      en: "Flutter, Dart, Flame, Kotlin, Python, React, App Store and Google Play release processes",
      tr: "Flutter, Dart, Flame, Kotlin, Python, React, App Store ve Google Play yayın süreçleri",
    },
  },
  {
    title: { en: "IT", tr: "BT" },
    summary: {
      en: "Technical support, troubleshooting, Windows installation and configuration, hardware support",
      tr: "Teknik destek, sorun giderme, Windows kurulum ve yapılandırma, donanım desteği",
    },
  },
  {
    title: { en: "Languages", tr: "Diller" },
    summary: { en: "Turkish (native), English (B2)", tr: "Türkçe (ana dil), İngilizce (B2)" },
  },
];
