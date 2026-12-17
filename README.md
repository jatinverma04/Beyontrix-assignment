# Tabiji 旅路

**Tabiji** (旅路, "the journey") is a calm guide to Japan for **first-time visitors**. It covers three cities on the classic first-trip route: **Kyoto, Tokyo and Osaka**. Each city has three highlights and one practical tip.

Pick a city in the navigation and the page changes its character to match, while the layout and content stay familiar.

## Design

One shared system built from Japanese visual culture: washi paper, sumi ink, Mincho type, a hanko seal logo (旅, "travel"), highlights numbered 一 二 三 on stamps, and the tip presented as an *omikuji*, the paper fortune drawn at shrines.

Each city then has its own aesthetic:

| | Kyoto 京都 | Tokyo 東京 | Osaka 大阪 |
| --- | --- | --- | --- |
| Mood | Classical | Modern | Hearty |
| Accent | Shu vermilion, the colour of torii gates | Edo-murasaki, the purple of old Edo | Verdigris, from Osaka Castle's roofs |
| Headings | Shippori Mincho | Host Grotesk, tight and bold | Shippori Mincho, bold |
| Hero window | *Marumado* round window, opens from the centre | *Kakumado* square window, slides open like a shōji | *Katōmado* arched window, rises from below |
| Corners | Soft | Crisp | Generous |
| Pattern | *Seigaiha* waves | *Ichimatsu* checks | *Shippō* circles |
| Falling motif | Sakura petals | Ginkgo leaves, Tokyo's symbol tree | Ume plum blossoms |

Colours stay low-contrast and easy on the eyes. Motion is limited to the window reveal, the falling motif and underline-draw hovers, and all of it switches off when the visitor prefers reduced motion.

## How it works

- All copy and images live in `src/data/content.ts`, one entry per city.
- Each city's look is a set of CSS variables on a `[data-city]` wrapper (`src/index.css`), exposed to Tailwind through `@theme inline`. Components use tokens like `text-accent`, `rounded-card` and `font-display`, so they have no city-specific styling of their own.
- The city switcher uses real links (`?city=tokyo`), so every city can be shared, bookmarked or opened in a new tab. Plain clicks switch in place, and the back button works.
- Images are optimised WebP. Highlights use `srcset` (960px and 1600px), so phones download the smaller files.

## Tech stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) icons (`lucide-react`)
- Self-hosted fonts via [Fontsource](https://fontsource.org/): Host Grotesk and Shippori Mincho (Latin subset). Kanji fall back to the system Mincho (Hiragino on Apple devices, Yu Mincho on Windows), so no multi-megabyte Japanese font is downloaded.

## Run locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

## Deploy

`npm run build` writes a static site to `dist/`. The build uses relative asset paths (`base: './'` in `vite.config.ts`), so it works on Vercel, Netlify or GitHub Pages without extra config.

## Project structure

```
├── index.html                 # page shell, title and meta tags
├── public/favicon.svg         # hanko mark
└── src/
    ├── main.tsx               # React entry, font imports
    ├── App.tsx                # current city, URL sync, page layout
    ├── index.css              # shared theme + per-city tokens, keyframes, patterns
    ├── data/content.ts        # cities: hero, facts, highlights, tip
    ├── assets/images/
    │   ├── kyoto/
    │   ├── tokyo/
    │   └── osaka/
    └── components/
        ├── Header.tsx         # logo and city switcher
        ├── Hanko.tsx          # seal logo
        ├── Hero.tsx           # headline, city window, quick facts
        ├── FallingMotif.tsx   # petals, leaves or blossoms (decorative)
        ├── Highlights.tsx     # three highlights
        ├── TravelTip.tsx      # omikuji-style tip
        └── Footer.tsx
```

## Credits

All photos are from Wikimedia Commons. They were cropped, resized and converted to WebP.

| City | Photo | Author | Licence |
| --- | --- | --- | --- |
| Kyoto | [Yasaka-dori early morning with the Tower of Yasaka](https://commons.wikimedia.org/wiki/File:Yasaka-dori_early_morning_with_street_lanterns_and_the_Tower_of_Yasaka_(Hokan-ji_Temple),_Kyoto,_Japan.jpg) | Basile Morin | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Kyoto | [Double torii path at Fushimi Inari Taisha Shrine](https://commons.wikimedia.org/wiki/File:Double_torii_path_at_Fushimi_Inari_Taisha_Shrine,_Kyoto,_Japan.jpg) | Basile Morin | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Kyoto | [Bamboo Forest, Arashiyama](https://commons.wikimedia.org/wiki/File:Bamboo_Forest,_Arashiyama,_Kyoto,_Japan.jpg) | Basile Morin | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Kyoto | [Higashiyama Streets](https://commons.wikimedia.org/wiki/File:HigashiyamaStreets7215.jpg) | lumoplank | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Tokyo | [Asakusa](https://commons.wikimedia.org/wiki/File:Asakusa_(16180926015).jpg) | redlegsfan21 | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| Tokyo | [Kaminarimon 2020-04-19](https://commons.wikimedia.org/wiki/File:Kaminarimon_2020-04-19.jpg) | Asanagi | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Tokyo | [Meiji-jingu Torii 1](https://commons.wikimedia.org/wiki/File:Meiji-jingu_Torii_1.jpg) | Zairon | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Tokyo | [Shibuya crossing 2012](https://commons.wikimedia.org/wiki/File:1_shibuya_crossing_2012.jpg) | chensiyuan | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Osaka | [Osaka castle 2](https://commons.wikimedia.org/wiki/File:Osaka_castle_2.jpg) | Syced | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Osaka | [Osaka Dotonbori yoru](https://commons.wikimedia.org/wiki/File:Osaka_Dotonbori_yoru.jpg) | Sakai Yayoi | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Osaka | [Shinsekai Tsutenkaku at night](https://commons.wikimedia.org/wiki/File:Shinsekai_Tsutenkaku_at_night_2022-04-23.jpg) | Dick Thomas Johnson | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Osaka | [Seafood in Kuromon Market](https://commons.wikimedia.org/wiki/File:Seafood_in_Kuromon_Market,_Osaka_on_June_7th,_2017.jpg) | Choi2451 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

Fonts: Host Grotesk and Shippori Mincho (SIL Open Font License). Icons: [Lucide](https://lucide.dev/) (ISC). Scaffolded with the official `create-vite` React + TypeScript template.
