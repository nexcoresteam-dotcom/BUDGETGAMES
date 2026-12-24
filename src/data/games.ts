/**
 * BUDGET PLAY game catalog.
 *
 * To add a game: add one entry below. Its artwork is looked up by `id` in
 * src/assets/games (`<id>-wide` for the moving banners, `<id>-cover` for the
 * catalog). A game without artwork shows a clean dark card with its title.
 *
 * `available` stays false until you have confirmed the game is offered through
 * BUDGET PLAY; only then does the site say so.
 */
export type GameCategory =
  | "Action"
  | "Adventure"
  | "RPG"
  | "Open World"
  | "Racing"
  | "Horror"
  | "Fighting";

export type Game = {
  id: string;
  title: string;
  genre: string;
  categories: GameCategory[];
  developer: string;
  year: number;
  description: string;
  available: boolean;
};

export const categories: GameCategory[] = [
  "Action",
  "Adventure",
  "RPG",
  "Open World",
  "Racing",
  "Horror",
  "Fighting",
];

export const games: Game[] = [
  {
    id: "spiderman2",
    title: "Marvel's Spider-Man 2",
    genre: "Action-Adventure",
    categories: ["Action", "Adventure", "Open World"],
    developer: "Insomniac Games",
    year: 2023,
    description:
      "Swing through New York as both Peter Parker and Miles Morales in a superhero adventure.",
    available: false,
  },
  {
    id: "gta5",
    title: "Grand Theft Auto V",
    genre: "Open World Action",
    categories: ["Action", "Open World"],
    developer: "Rockstar North",
    year: 2013,
    description:
      "Three criminals plan a series of daring heists across the sprawling city of Los Santos.",
    available: false,
  },
  {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    genre: "Open World Western",
    categories: ["Action", "Adventure", "Open World"],
    developer: "Rockstar Games",
    year: 2018,
    description:
      "Follow outlaw Arthur Morgan and the Van der Linde gang at the end of the Wild West era.",
    available: false,
  },
  {
    id: "tsushima",
    title: "Ghost of Tsushima",
    genre: "Action-Adventure",
    categories: ["Action", "Adventure", "Open World"],
    developer: "Sucker Punch Productions",
    year: 2020,
    description:
      "A samurai fights to protect Tsushima Island during the first Mongol invasion of Japan.",
    available: false,
  },
  {
    id: "cyberpunk",
    title: "Cyberpunk 2077",
    genre: "Action RPG",
    categories: ["Action", "RPG", "Open World"],
    developer: "CD Projekt Red",
    year: 2020,
    description:
      "An open-world story set in Night City, a megalopolis obsessed with power and body modification.",
    available: false,
  },
  {
    id: "ragnarok",
    title: "God of War Ragnarök",
    genre: "Action-Adventure",
    categories: ["Action", "Adventure"],
    developer: "Santa Monica Studio",
    year: 2022,
    description:
      "Kratos and Atreus journey through the Nine Realms as Ragnarök draws near.",
    available: false,
  },
  {
    id: "wukong",
    title: "Black Myth: Wukong",
    genre: "Action RPG",
    categories: ["Action", "RPG"],
    developer: "Game Science",
    year: 2024,
    description:
      "An action RPG rooted in Chinese mythology and the classic novel Journey to the West.",
    available: false,
  },
  {
    id: "forza5",
    title: "Forza Horizon 5",
    genre: "Racing",
    categories: ["Racing", "Open World"],
    developer: "Playground Games",
    year: 2021,
    description:
      "Race hundreds of cars across a vibrant open-world recreation of Mexico.",
    available: false,
  },
  {
    id: "re4",
    title: "Resident Evil 4",
    genre: "Survival Horror",
    categories: ["Horror", "Action"],
    developer: "Capcom",
    year: 2023,
    description:
      "Leon S. Kennedy searches a remote European village for the president's missing daughter.",
    available: false,
  },
  {
    id: "eldenring",
    title: "Elden Ring",
    genre: "Action RPG",
    categories: ["Action", "RPG", "Open World"],
    developer: "FromSoftware",
    year: 2022,
    description:
      "Explore the Lands Between and become the Elden Lord in a vast dark-fantasy world.",
    available: false,
  },
  {
    id: "hogwarts",
    title: "Hogwarts Legacy",
    genre: "Action RPG",
    categories: ["Adventure", "RPG", "Open World"],
    developer: "Avalanche Software",
    year: 2023,
    description:
      "Live your own story as a student at Hogwarts in the wizarding world of the 1800s.",
    available: false,
  },
  {
    id: "tlou1",
    title: "The Last of Us Part I",
    genre: "Action-Adventure",
    categories: ["Action", "Adventure", "Horror"],
    developer: "Naughty Dog",
    year: 2022,
    description:
      "Joel and Ellie cross a post-pandemic United States in a story of survival and loss.",
    available: false,
  },
  {
    id: "guardians",
    title: "Marvel's Guardians of the Galaxy",
    genre: "Action-Adventure",
    categories: ["Action", "Adventure"],
    developer: "Eidos-Montréal",
    year: 2021,
    description:
      "Lead the Guardians as Star-Lord through a wild, story-driven ride across the cosmos.",
    available: false,
  },
  {
    id: "sf6",
    title: "Street Fighter 6",
    genre: "Fighting",
    categories: ["Fighting"],
    developer: "Capcom",
    year: 2023,
    description:
      "The legendary fighting series returns with new modes, new fighters and classic rivals.",
    available: false,
  },
  {
    id: "tekken8",
    title: "Tekken 8",
    genre: "Fighting",
    categories: ["Fighting"],
    developer: "Bandai Namco",
    year: 2024,
    description:
      "The Mishima saga continues with aggressive new combat and a roster of iconic fighters.",
    available: false,
  },
];

type AssetPointer = { url: string };

const artwork = import.meta.glob<AssetPointer>("../assets/games/*.asset.json", {
  eager: true,
  import: "default",
});

function artworkUrl(id: string, kind: "wide" | "cover"): string | undefined {
  return artwork[`../assets/games/${id}-${kind}.jpg.asset.json`]?.url;
}

/** Landscape banner artwork, or undefined when the game has none. */
export const bannerUrl = (id: string) => artworkUrl(id, "wide");
/** Portrait cover artwork, or undefined when the game has none. */
export const coverUrl = (id: string) => artworkUrl(id, "cover");
