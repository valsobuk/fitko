# FitLab

Multipage web pre fitness centrum FitLab — Astro + Tailwind CSS.

## Spustenie

```bash
npm install
npm run dev
```

Web beží na `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview
```

## Konfigurácia

Všetko dôležité je v `src/config/site.ts`:

- kontaktné údaje (NAP)
- externé linky (rezervácia, členstvo, sociálne siete)
- logo cesta (`logo: '/fitlablogo.png'` po nahratí vlastného loga)
- Web3Forms access key pre kontaktný formulár

### Logo

Nahraď `public/fitlablogo.svg` vlastným `fitlablogo.png` a v `site.ts` nastav:

```ts
logo: '/fitlablogo.png',
```

### Web3Forms

1. Získaj access key na [web3forms.com](https://web3forms.com)
2. Vlož ho do `siteConfig.form.web3formsAccessKey`

### Produkčná URL

Pred deployom uprav v `astro.config.mjs` a `src/config/site.ts`:

```ts
url: 'https://tvoja-domena.sk',
```

## Deploy na Vercel

1. Pushni repozitár na GitHub
2. Importuj projekt na [vercel.com](https://vercel.com)
3. Framework: Astro (auto-detect)
4. Pripoj doménu v Project Settings → Domains
5. Po deployi pridaj sitemap do [Google Search Console](https://search.google.com/search-console):
   `https://tvoja-domena.sk/sitemap-index.xml`

## Štruktúra stránok

| Stránka | URL |
|---------|-----|
| Domov | `/` |
| O nás | `/o-nas` |
| Cenník | `/cennik` |
| Tréneri | `/treneri` |
| Rozvrh | `/rozvrh` |
| Galéria | `/galeria` |
| Kontakt | `/kontakt` |

## Obsah

Placeholder dáta sú v `src/content/`. Nahraď ich skutočnými textami, cenami a fotkami pred spustením.
