import type { MusicCreditGroup, MusicEntry, MusicVideo } from '../types'

export const imdbUrl = 'https://www.imdb.com/name/nm16887698/'

export const bio: string[] = [
  "Born and raised in Nashville, Tennessee, I'm a violist with a dual interest in music and technology. I studied at Vanderbilt University, earning a double major in music and computer science. There, I was fortunate enough to receive the Dean's Honor and Laura Kemp Goad music scholarships.",
  "Currently, I work as a software engineer at a global technology company in Nashville. I maintain my musical passion by seeking out performance and recording opportunities. I can often be found recording at Ocean Way Studios, where I've had the opportunity to record film, TV, and video game soundtracks for entities such as Disney, Marvel, Sony, Warner Brothers, Amazon, Netflix, Apple TV, and others. By juggling my career and my passion for music, I continue to explore the fascinating intersection between music and technology.",
]

export const companies: string[] = [
  'Disney',
  'Netflix',
  'Apple',
  'Warner Bros.',
  'Universal',
  'Sony',
  'HBO',
  'Amazon',
  'Riot Games',
  'EA',
  'Blizzard',
  'Bungie',
  'Nexon',
  'Airship Syndicate',
]

export const creditGroups: MusicCreditGroup[] = [
  {
    category: 'Film & Television',
    credits: [
      {
        title: 'The Boys',
        detail: 'Amazon',
        note: 'Season 3',
        url: 'https://www.primevideo.com/detail/The-Boys/0HLDL6JTNVIK6GJDH0UIW4TES8',
      },
      {
        title: 'Trolls Band Together',
        detail: 'Universal',
        url: 'https://www.dreamworks.com/movies/trolls-band-together',
      },
      {
        title: 'Whitney Houston: I Wanna Dance with Somebody',
        detail: 'Sony Pictures',
        url: 'https://www.sonypictures.com/movies/iwannadancewithsomebody',
      },
      {
        title: 'The Six Triple Eight',
        detail: 'Netflix',
        url: 'https://www.netflix.com/title/81590591',
      },
      {
        title: 'Matchbox The Movie',
        detail: 'Apple',
        url: 'https://www.apple.com/tv-pr/originals/matchbox-the-movie/',
      },
      {
        title: 'Franklin',
        detail: 'Apple',
        url: 'https://www.apple.com/tv-pr/originals/franklin/',
      },
      {
        title: 'Mel Brooks: The 99 Year Old Man!',
        detail: 'HBO',
        note: 'Music by Jeff Morrow',
        url: 'https://www.hbomax.com/show/c967b1a4-d0e2-491e-967e-ae09f88fef62',
      },
      {
        title: 'The Gray House',
        detail: 'Amazon',
        note: 'Music by John Debney and Bruce Broughton, conducted by Bruce Broughton',
        url: 'https://www.primevideo.com/detail/The-Gray-House/0N4E8VP0XPEGSIOZTT5MNWTVS3',
      },
      {
        title: 'A Christmas Story Christmas',
        detail: 'Warner Bros.',
        url: 'https://www.warnerbros.com/movies/christmas-story-christmas',
      },
      {
        title: 'Knights of the Zodiac',
        detail: 'Anime series',
        note: 'Seasons 2 and 3',
        url: 'https://www.crunchyroll.com/series/GVDHX8JKG/saint-seiya-knights-of-the-zodiac---battle-for-sanctuary',
      },
      {
        title: 'Space Cadet',
        detail: 'Amazon',
        url: 'https://www.primevideo.com/detail/Space-Cadet/0MW8G24CLDXNZI3YP3TUA5E6KU',
      },
      {
        title: 'The Silent Service',
        detail: 'Japanese film',
        note: 'Music by Yoshihiro Ike',
        url: 'https://silent-service.jp/',
      },
      {
        title: 'Muromachi Outsiders',
        detail: 'Japanese film',
        url: 'https://muromachi-outsiders.jp/',
      },
      {
        title: 'Aibou',
        detail: 'Japanese TV series',
        note: 'Season 22 opening',
        url: 'https://www.tv-asahi.co.jp/aibou/',
      },
    ],
  },
  {
    category: 'Video Games',
    credits: [
      {
        title: "Marvel's Spider-Man 2",
        detail: 'Sony',
        url: 'https://www.playstation.com/en-us/games/marvels-spider-man-2/',
      },
      {
        title: "Marvel's Wolverine",
        detail: 'Sony',
        note: 'Music by David Fleming',
        url: 'https://www.playstation.com/en-us/games/marvels-wolverine/',
      },
      {
        title: 'League of Legends',
        detail: 'Riot Games',
        url: 'https://www.leagueoflegends.com/en-us/',
      },
      {
        title: 'Diablo IV',
        detail: 'Blizzard',
        url: 'https://diablo4.blizzard.com/',
      },
      {
        title: 'The Sims 4',
        detail: 'EA',
        url: 'https://www.ea.com/games/the-sims/the-sims-4',
      },
      {
        title: 'Madden NFL 25',
        detail: 'EA',
        url: 'https://www.ea.com/games/madden-nfl',
      },
      {
        title: 'Apex Legends',
        detail: 'EA',
        note: 'Season 21',
        url: 'https://www.ea.com/games/apex-legends/apex-legends',
      },
      {
        title: 'Destiny 2',
        detail: 'Bungie',
        note: 'Seasonal DLC',
        url: 'https://www.bungie.net/7/en/Destiny',
      },
      {
        title: 'Harry Potter: Quidditch Champions',
        detail: 'Warner Bros.',
        url: 'https://www.quidditchchampions.com/en-us',
      },
      {
        title: 'The First Descendant',
        detail: 'Nexon',
        url: 'https://tfd.nexon.com/en/main',
      },
      {
        title: 'MultiVersus',
        detail: 'Warner Bros.',
        url: 'https://store.steampowered.com/app/1818750/MultiVersus/',
      },
      {
        title: 'Wayfinder',
        detail: 'Airship Syndicate',
        url: 'https://store.steampowered.com/app/1171690/Wayfinder/',
      },
    ],
  },
  {
    category: 'Artists, Ensembles & Live Experiences',
    credits: [
      {
        title: 'Begin Again',
        detail: 'Absolute Silence',
        note: 'String Director for a live album recorded at Ocean Way Studio A, October 2026',
        url: 'https://beginagainnashville.com/',
      },
      { title: 'EPCOT nighttime show', detail: 'Disney' },
      {
        title: 'Once Upon a Christmastime Parade',
        detail: 'Disney',
        note: '2024',
        url: 'https://disneyworld.disney.go.com/entertainment/magic-kingdom/mickeys-once-upon-christmastime-parade/',
      },
      {
        title: 'Symphonic Sessions at the Fisher Center',
        detail: 'Cody Fry',
        url: 'https://www.codyfry.com/',
      },
      {
        title: '“Hopeful” Monsters',
        detail: 'Chatterbird',
        note: 'By Michael Rose',
        url: 'https://www.chatterbird.org/',
      },
      { title: 'Shoreline: When I Need You Most', detail: 'Amy Hooper' },
    ],
  },
]

// The sections below stay hidden on the page until they have entries.
export const performances: MusicEntry[] = [
  {
    title: 'From the North, with Joy',
    detail: 'Nashville Chamber Music Society',
    note: 'December 6, 2026, 7:00 PM at Wightman Chapel, Scarritt Bennett Center',
    url: 'https://www.tickettailor.com/events/ncms/2367933',
    date: '2026-12-06',
  },
  {
    title: 'K-LOVE Fan Awards with CAIN',
    detail: 'Grand Ole Opry House',
    note: '2024',
    url: 'https://www.klove.com/music/blog/music-news/2024-k-love-fan-awards-the-votes-are-in-8179',
  },
  {
    title: 'Nashville Chamber Music Society',
    detail: 'Chamber music',
    note: 'Multiple performances',
    url: 'https://www.nashvillecms.org/our-story-mission',
  },
  {
    title: 'Rhose Studio Strings',
    detail: 'String ensemble, Nashville',
    note: 'Multiple appearances',
  },
]

// Shown below the performances. Use the player's embed address for embedUrl.
export const performanceVideos: MusicVideo[] = [
  {
    title: 'Paradise Valley Fault Line',
    detail: 'Brett Koolik, live at Sound Emporium',
    note: 'Viola, 2022',
    url: 'https://www.youtube.com/watch?v=mCamHXZZsyQ',
    embedUrl: 'https://www.youtube-nocookie.com/embed/mCamHXZZsyQ',
  },
]

export const education: MusicEntry[] = [
  {
    title: 'Vanderbilt University',
    detail: 'Bachelor of Musical Arts, Viola',
    note: "Double major in music and computer science. Dean's Honor and Laura Kemp Goad music scholarships.",
    url: 'https://blair.vanderbilt.edu/',
  },
  {
    title: 'Teachers',
    detail: 'Kathryn Plummer, Daniel Reinker, and John Kochanowski',
    note: 'Private lessons with Erika Eckert, Jenny Snyder Kozoros, and Peter Chun.',
  },
  {
    title: 'Summer festivals',
    detail: 'Brevard Music Festival and Eastern Music Festival',
    note: 'Worked with conductors Gerard Schwarz, José-Luis Novo, Grant Cooper, Keith Lockhart, and Ken Lam.',
  },
]
