# 📐 saitkaplan.com

**Sait Kaplan'ın kişisel sitesi: özgeçmiş ve projeler.**

[English summary](#-english)

![Site](https://img.shields.io/badge/site-saitkaplan.com-1f4b8f)
![Yayın](https://img.shields.io/badge/yay%C4%B1n-GitHub%20Pages-0F1923)
![Lisans](https://img.shields.io/badge/lisans-%C3%B6zel-red)

---

## ⚖️ Lisans

**Telif hakkı © 2026-2027 Sait Kaplan. Bütün hakları saklıdır.**

Bu proje açık kaynak **değildir**. Repoyu görmek ya da klonlamak, herhangi bir parçasını kullanma, kopyalama, değiştirme, dağıtma ya da sahiplenme hakkı **vermez**. Tam metin: [`LICENSE`](./LICENSE).

---

## 🌐 Nedir?

Tek sayfalık, iki dilli, tamamen statik bir özgeçmiş ve proje sitesi: [saitkaplan.com](https://saitkaplan.com).

---

## ✨ Özellikler

- **İçerik:** deneyim, projeler, eğitim, yetenekler ve iletişim.
- **PDF ve baskı:** sayfa tek düğmeyle A4 özgeçmiş olarak kaydedilir ya da yazdırılır.
- **Dil:** Türkçe ve İngilizce; ilk açılışta tarayıcının dili.
- **Gizlilik:** çerez ve ölçüm yoktur; yazı tipleri siteden sunulur, dışarıdan kaynak yüklenmez.

---

## 🧱 Teknoloji

Paketlerin sürümleri [`package.json`](./package.json) dosyasındadır.

| Katman | Seçim |
| --- | --- |
| Arayüz | **React** · **TypeScript** |
| Yönlendirme | **React Router** (framework mode), `ssr: false` ve ön derleme |
| Derleme | **Vite** |
| Yayın | **GitHub Actions** ve **GitHub Pages** |

Çalışan bir sunucu yoktur: derleme her sayfayı gerçek bir HTML dosyası olarak üretir.

---

## 🗂️ Klasörler

```text
app/
├─ root.tsx        sayfa iskeleti, açılış betiği, ortak stiller
├─ routes/         ana sayfa, 404
├─ components/     menü, altbilgi, dil düğmesi; profile/ özgeçmişin parçaları
├─ content/        özgeçmişin içeriği ve arayüz metinleri, TR ve EN
├─ data/           dış bağlantılar
├─ fonts/          IBM Plex Sans, IBM Plex Mono ve lisansları
├─ lib/            adresler, dil, meta etiketleri
└─ styles/         sayfa ve baskı stilleri; değerler tokens.css dosyasında
public/            olduğu gibi yayımlanan dosyalar
scripts/           derleme sonrası işler (404.html, sitemap.xml)
```

---

## 🚀 Başlangıç

**Gerekenler:** Node.js ve npm. Yayında kullanılan Node sürümü [`deploy.yml`](./.github/workflows/deploy.yml) → `node-version` satırındadır.

```bash
npm install         # ilk kurulumda
npm run dev         # http://localhost:5173, yalnızca bu bilgisayardan açılır
npm run typecheck   # tip denetimi
npm run lint        # ESLint
npm run build       # yayına giden dosyalar: build/client/
```

---

## 📦 Yayın

`main` dalına her push siteyi yayımlar: tip denetimi, lint, derleme, GitHub Pages. İlk ikisinden biri hata verirse yayın durur.

---

## 👤 Künye

**Geliştirici** · Sait Kaplan

**Kaynaklar** ·
[React](https://react.dev) ·
[React Router](https://reactrouter.com) ·
[Vite](https://vite.dev) ·
[IBM Plex](./app/fonts)

---

## 🌍 English

**saitkaplan.com** is the personal website of Sait Kaplan: a one-page, fully static, bilingual (Turkish and English) résumé and project site built with React, TypeScript, React Router and Vite, and published on GitHub Pages. One button saves the page as an A4 PDF or prints it.

**License:** Copyright © 2026-2027 Sait Kaplan. All rights reserved. This is **not** an open-source project: viewing or cloning this repository grants no right to use, copy, modify or redistribute any part of it. Full terms in [`LICENSE`](./LICENSE).

**Run:** `npm install`, then `npm run dev`.
