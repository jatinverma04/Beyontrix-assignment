import arashiyamaBamboo from '../assets/images/kyoto/arashiyama-bamboo-1600.webp'
import arashiyamaBambooSmall from '../assets/images/kyoto/arashiyama-bamboo-960.webp'
import fushimiInari from '../assets/images/kyoto/fushimi-inari-1600.webp'
import fushimiInariSmall from '../assets/images/kyoto/fushimi-inari-960.webp'
import higashiyama from '../assets/images/kyoto/higashiyama-1600.webp'
import higashiyamaSmall from '../assets/images/kyoto/higashiyama-960.webp'
import yasakaPagoda from '../assets/images/kyoto/yasaka-pagoda.webp'
import dotonbori from '../assets/images/osaka/dotonbori-1600.webp'
import dotonboriSmall from '../assets/images/osaka/dotonbori-960.webp'
import kuromonMarket from '../assets/images/osaka/kuromon-market-1600.webp'
import kuromonMarketSmall from '../assets/images/osaka/kuromon-market-960.webp'
import osakaCastle from '../assets/images/osaka/osaka-castle.webp'
import shinsekai from '../assets/images/osaka/shinsekai-1600.webp'
import shinsekaiSmall from '../assets/images/osaka/shinsekai-960.webp'
import kaminarimon from '../assets/images/tokyo/kaminarimon-1600.webp'
import kaminarimonSmall from '../assets/images/tokyo/kaminarimon-960.webp'
import meijiJingu from '../assets/images/tokyo/meiji-jingu-1600.webp'
import meijiJinguSmall from '../assets/images/tokyo/meiji-jingu-960.webp'
import sensojiPagoda from '../assets/images/tokyo/sensoji-pagoda.webp'
import shibuyaCrossing from '../assets/images/tokyo/shibuya-crossing-1600.webp'
import shibuyaCrossingSmall from '../assets/images/tokyo/shibuya-crossing-960.webp'

export type CityId = 'kyoto' | 'tokyo' | 'osaka'

export type Photo = {
  src: string
  srcSet?: string
  alt: string
  width: number
  height: number
}

export type Highlight = {
  name: string
  kanji: string
  area: string
  description: string
  duration: string
  bestTime: string
  image: Photo
}

export type City = {
  id: CityId
  name: string
  kanji: string
  hero: {
    title: string
    intro: string
    caption: string
    facts: { label: string; value: string }[]
    image: Photo
  }
  highlightsIntro: string
  highlights: Highlight[]
  tip: {
    title: string
    body: string
    steps: string[]
  }
}

const square = (src: string, alt: string): Photo => ({ src, alt, width: 1200, height: 1200 })

const wide = (large: string, small: string, alt: string, height: number): Photo => ({
  src: large,
  srcSet: `${small} 960w, ${large} 1600w`,
  alt,
  width: 1600,
  height,
})

const bestFor = { label: 'Best for', value: 'First-time visitors' }
const bestSeasons = { label: 'Best seasons', value: 'Spring and autumn' }

export const cities: City[] = [
  {
    id: 'kyoto',
    name: 'Kyoto',
    kanji: '京都',
    hero: {
      title: 'Kyoto, at your own pace.',
      intro:
        'Thousand-year-old temples, quiet bamboo paths and lantern-lit lanes, all a short bus ride apart. A first visit, planned around three places and one good habit.',
      caption: 'Yasaka Pagoda from Yasaka-dōri, early morning',
      facts: [bestFor, bestSeasons, { label: 'From Osaka', value: '15 min by Shinkansen' }],
      image: square(
        yasakaPagoda,
        'The five-storey Yasaka Pagoda rising above a quiet stone street lined with wooden houses and lit lanterns',
      ),
    },
    highlightsIntro:
      'Kyoto has around 1,600 temples. You only need three to begin, and each fits easily into half a day.',
    highlights: [
      {
        name: 'Fushimi Inari Taisha',
        kanji: '伏見稲荷大社',
        area: 'Southern Kyoto',
        description:
          'Thousands of vermilion torii gates wind up the slopes of Mount Inari. Most visitors turn back after the first stretch, so keep climbing for quieter paths and city views.',
        duration: '2–3 hours',
        bestTime: 'Before 8 am',
        image: wide(
          fushimiInari,
          fushimiInariSmall,
          'Two parallel tunnels of bright orange torii gates on a stone path at Fushimi Inari shrine',
          1067,
        ),
      },
      {
        name: 'Arashiyama Bamboo Grove',
        kanji: '嵐山 竹林の小径',
        area: 'Western Kyoto',
        description:
          'Tall green stalks close in overhead along a short, peaceful path. Pair it with the garden at Tenryū-ji next door and a slow walk beside the Katsura River.',
        duration: 'Half a day',
        bestTime: 'Early morning',
        image: wide(
          arashiyamaBamboo,
          arashiyamaBambooSmall,
          'Dense, tall green bamboo stalks in the Arashiyama bamboo forest',
          1067,
        ),
      },
      {
        name: 'Higashiyama Old Town',
        kanji: '東山',
        area: 'Eastern Kyoto',
        description:
          'The stone lanes of Ninenzaka and Sannenzaka climb past tea houses and craft shops to Kiyomizu-dera. Come back at dusk, when the lanterns glow and the day crowds have gone.',
        duration: 'Half a day',
        bestTime: 'At dusk',
        image: wide(
          higashiyama,
          higashiyamaSmall,
          'A stone-paved lane lined with traditional wooden houses and glowing lanterns in Higashiyama at night',
          1098,
        ),
      },
    ],
    tip: {
      title: 'Get an ICOCA card on day one.',
      body: 'Kyoto is easiest to explore by bus and train, and counting coins at every stop slows you down. A rechargeable ICOCA card lets you tap and go, and it also works at most convenience stores.',
      steps: [
        'Buy one from a JR ticket machine at Kyoto Station, or add ICOCA to Apple Wallet on iPhone.',
        'Top it up with cash at any station machine. ¥3,000 covers a couple of busy days.',
        'Tap the reader on the way in and out of stations, and when you get off the bus.',
      ],
    },
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    kanji: '東京',
    hero: {
      title: 'Tokyo, one neighbourhood at a time.',
      intro:
        'An ancient temple, a forest shrine and the famous scramble crossing, all linked by trains that run like clockwork. A first visit, planned around three places and one good habit.',
      caption: 'Sensō-ji pagoda and Tokyo Skytree, Asakusa',
      facts: [bestFor, bestSeasons, { label: 'From Haneda Airport', value: 'About 30 min by train' }],
      image: square(
        sensojiPagoda,
        'The five-storey pagoda of Sensō-ji glowing gold at night, with the blue-lit Tokyo Skytree in the distance',
      ),
    },
    highlightsIntro:
      'Tokyo spreads across dozens of neighbourhoods, each with its own character. Start with these three; all are easy to reach by train.',
    highlights: [
      {
        name: 'Sensō-ji, Asakusa',
        kanji: '浅草寺',
        area: 'Asakusa, east Tokyo',
        description:
          "Tokyo's oldest temple, entered through the giant red lantern of Kaminarimon. Browse the snack stalls of Nakamise-dōri on the way to the main hall.",
        duration: '2 hours',
        bestTime: 'Early morning',
        image: wide(
          kaminarimon,
          kaminarimonSmall,
          'The red Kaminarimon gate of Sensō-ji with its huge paper lantern, under a clear blue sky',
          1200,
        ),
      },
      {
        name: 'Meiji Jingū',
        kanji: '明治神宮',
        area: 'Harajuku',
        description:
          "A forest shrine in the middle of the city. Wide gravel paths lead under huge wooden torii to the main hall, and Harajuku's Takeshita Street is a short walk away.",
        duration: '1–2 hours',
        bestTime: 'Morning',
        image: wide(
          meijiJingu,
          meijiJinguSmall,
          'A tall wooden torii gate over a wide gravel path through the forest at Meiji Jingū',
          1202,
        ),
      },
      {
        name: 'Shibuya Crossing',
        kanji: '渋谷スクランブル交差点',
        area: 'Shibuya',
        description:
          'When the lights turn green, crowds pour across from every direction at once. Watch from above first, then join the scramble yourself.',
        duration: '1 hour',
        bestTime: 'After dark',
        image: wide(
          shibuyaCrossing,
          shibuyaCrossingSmall,
          'Crowds crossing the Shibuya scramble crossing at night, surrounded by lit-up buildings and screens',
          1090,
        ),
      },
    ],
    tip: {
      title: 'Stay near the Yamanote Line.',
      body: 'Tokyo is vast, and the right base saves hours. The JR Yamanote Line loops around the centre, linking Shinjuku, Shibuya, Harajuku, Ueno and Tokyo Station, so a hotel near one of its stops keeps most first-trip sights close.',
      steps: [
        'Choose a hotel within a short walk of a Yamanote Line station, such as Shinjuku, Shibuya or Ueno.',
        'Tap in with a Suica or PASMO card, or add Suica to Apple Wallet on iPhone.',
        'Avoid the morning rush, roughly 7:30 to 9:30 am, when trains into the centre are packed.',
      ],
    },
  },
  {
    id: 'osaka',
    name: 'Osaka',
    kanji: '大阪',
    hero: {
      title: 'Osaka, come hungry.',
      intro:
        "Japan's kitchen: neon canals, retro side streets and markets that grill to order. A first visit, planned around three places and one local habit.",
      caption: 'The main tower of Osaka Castle',
      facts: [bestFor, bestSeasons, { label: 'From Kansai Airport', value: 'About 45 min by train' }],
      image: square(
        osakaCastle,
        'The white and green main tower of Osaka Castle with gold details, seen from below against a blue sky',
      ),
    },
    highlightsIntro:
      'Osakans call it kuidaore: eat until you drop. All three of these are a short subway ride from Namba.',
    highlights: [
      {
        name: 'Dōtonbori',
        kanji: '道頓堀',
        area: 'Namba',
        description:
          'Giant neon signs and a mechanical crab line this canal-side street. It is the home of takoyaki and okonomiyaki, so plan dinner here.',
        duration: 'An evening',
        bestTime: 'After dark',
        image: wide(
          dotonbori,
          dotonboriSmall,
          'The Dōtonbori canal at night, lined with lanterns and huge illuminated advertising signs',
          1067,
        ),
      },
      {
        name: 'Shinsekai',
        kanji: '新世界',
        area: 'Naniwa',
        description:
          'A retro neighbourhood built around Tsūtenkaku tower, full of lantern-lit kushikatsu bars. The house rule: never double-dip in the shared sauce.',
        duration: '2 hours',
        bestTime: 'Evening',
        image: wide(
          shinsekai,
          shinsekaiSmall,
          'A Shinsekai street at night with colourful restaurant signs and the illuminated Tsūtenkaku tower ahead',
          1067,
        ),
      },
      {
        name: 'Kuromon Market',
        kanji: '黒門市場',
        area: 'Nippombashi',
        description:
          "More than a hundred stalls of seafood, skewers and fruit, long known as Osaka's kitchen. Many grill to order, so you can graze your way down the arcade.",
        duration: '1–2 hours',
        bestTime: 'Late morning',
        image: wide(
          kuromonMarket,
          kuromonMarketSmall,
          'A Kuromon Market stall displaying grilled eel, rolled omelette and seafood skewers',
          900,
        ),
      },
    ],
    tip: {
      title: 'Stand on the right.',
      body: 'On escalators in Osaka, people stand on the right and leave the left side for walkers. Tokyo does the opposite, so it is an easy way to blend in when your trip crosses between the two.',
      steps: [
        'In Osaka, stand on the right and keep the left clear for people walking up.',
        'In Tokyo, switch sides: stand on the left.',
        'Some stations now ask everyone to stand still on both sides. Follow the signs, or copy the person in front.',
      ],
    },
  },
]

// Unknown or missing ?city= values fall back to Kyoto, so every link still lands on a full page.
export const findCity = (id: string | null): City => cities.find((c) => c.id === id) ?? cities[0]
