import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { games, categories, gameCategories } from "./schema";
import dotenv from "dotenv";

dotenv.config();

async function seed() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) throw new Error("DATABASE_URL not set");

  const pool = mysql.createPool(dbUrl);
  const db = drizzle(pool, { mode: "planetscale" });

  console.log("Seeding database...");

  // Seed categories
  await db.insert(categories).values([
    { name: "Action", slug: "action", description: "Fast-paced combat and adrenaline-pumping gameplay", image: "/games/cat-action.jpg", displayOrder: 1 },
    { name: "RPG", slug: "rpg", description: "Immersive role-playing adventures and character progression", image: "/games/cat-rpg.jpg", displayOrder: 2 },
    { name: "Adventure", slug: "adventure", description: "Explore vast worlds and uncover hidden secrets", image: "/games/cat-adventure.jpg", displayOrder: 3 },
    { name: "Strategy", slug: "strategy", description: "Tactical decision-making and resource management", image: "/games/cat-strategy.jpg", displayOrder: 4 },
    { name: "Simulation", slug: "simulation", description: "Build, create, and manage virtual worlds", image: "/games/cat-simulation.jpg", displayOrder: 5 },
    { name: "Sports", slug: "sports", description: "Competitive sports and racing experiences", image: "/games/cat-sports.jpg", displayOrder: 6 },
  ]);
  console.log("Categories seeded");

  // Get category IDs
  const allCats = await db.select().from(categories);
  const catMap = new Map(allCats.map((c) => [c.slug, c.id]));

  // Seed games
  const gameData = [
    {
      title: "Cyber Odyssey 2077",
      slug: "cyber-odyssey-2077",
      description: "Navigate the neon-soaked streets of Neo-Tokyo in this open-world cyberpunk RPG. Hack corporate networks, upgrade your cyberware, and uncover a conspiracy that threatens the entire megacity. Every choice shapes your destiny in this sprawling metropolis of the future.",
      developer: "Neon Forge Studios",
      publisher: "Digital Dreams",
      price: "59.99",
      discountPrice: "39.99",
      coverImage: "/games/cyber-odyssey.jpg",
      bannerImage: "/games/cyber-odyssey.jpg",
      rating: "4.7",
      featured: true,
      trending: true,
      fileSize: "85 GB",
      categorySlugs: ["action", "rpg"],
    },
    {
      title: "Eldoria: Age of Shadows",
      slug: "eldoria-age-of-shadows",
      description: "Embark on an epic fantasy journey through the realm of Eldoria. Battle ancient dragons, forge alliances with mystical factions, and wield legendary weapons against the encroaching darkness. A sprawling RPG with hundreds of hours of questing and exploration.",
      developer: "Mythic Arts",
      publisher: "Grand Legends",
      price: "49.99",
      coverImage: "/games/eldoria.jpg",
      bannerImage: "/games/eldoria.jpg",
      rating: "4.8",
      featured: true,
      trending: true,
      fileSize: "120 GB",
      categorySlugs: ["rpg", "adventure"],
    },
    {
      title: "Stellar Command",
      slug: "stellar-command",
      description: "Command your fleet across the galaxy in this real-time strategy epic. Build massive capital ships, research advanced technologies, and wage interstellar war. Every decision shapes the fate of civilizations in this deep tactical space combat experience.",
      developer: "Void Interactive",
      publisher: "Star Forge Games",
      price: "39.99",
      discountPrice: "29.99",
      coverImage: "/games/stellar-command.jpg",
      bannerImage: "/games/stellar-command.jpg",
      rating: "4.5",
      featured: true,
      trending: false,
      fileSize: "45 GB",
      categorySlugs: ["strategy"],
    },
    {
      title: "Neon Racer X",
      slug: "neon-racer-x",
      description: "The ultimate futuristic racing experience. Drift through neon-lit cyber highways at breakneck speeds, customize your anti-gravity vehicle, and dominate the underground racing league. Feel the adrenaline in this high-octane arcade racer.",
      developer: "Speed Demon Labs",
      publisher: "Turbo Entertainment",
      price: "29.99",
      coverImage: "/games/neon-racer.jpg",
      bannerImage: "/games/neon-racer.jpg",
      rating: "4.3",
      featured: false,
      trending: true,
      fileSize: "35 GB",
      categorySlugs: ["sports"],
    },
    {
      title: "Abyss Walker",
      slug: "abyss-walker",
      description: "Descend into the darkest depths of the ocean in this atmospheric exploration game. Discover bioluminescent creatures, uncover ancient underwater ruins, and survive the crushing pressure of the deep. A hauntingly beautiful journey to places light has never touched.",
      developer: "Deep Blue Interactive",
      publisher: "Oceanic Games",
      price: "34.99",
      coverImage: "/games/abyss-walker.jpg",
      bannerImage: "/games/abyss-walker.jpg",
      rating: "4.6",
      featured: false,
      trending: true,
      fileSize: "55 GB",
      categorySlugs: ["adventure"],
    },
    {
      title: "Pixel Kingdom",
      slug: "pixel-kingdom",
      description: "A nostalgic 16-bit adventure rebuilt for modern gamers. Build your castle, recruit chibi heroes, and defend against waves of adorable but dangerous enemies. Craft, explore, and conquer in this charming pixel-perfect world.",
      developer: "Retro Forge",
      publisher: "Pixel Perfect",
      price: "19.99",
      coverImage: "/games/pixel-kingdom.jpg",
      bannerImage: "/games/pixel-kingdom.jpg",
      rating: "4.4",
      featured: false,
      trending: false,
      fileSize: "2 GB",
      categorySlugs: ["rpg", "adventure"],
    },
    {
      title: "Void Hunter",
      slug: "void-hunter",
      description: "Survive aboard the derelict space station Artemis. Scavenge for resources, evade nightmarish creatures, and uncover the dark secret that led to the station's downfall. Every shadow hides a threat in this sci-fi horror masterpiece.",
      developer: "Nightmare Games",
      publisher: "Dark Horizon",
      price: "44.99",
      discountPrice: "34.99",
      coverImage: "/games/void-hunter.jpg",
      bannerImage: "/games/void-hunter.jpg",
      rating: "4.2",
      featured: true,
      trending: false,
      fileSize: "65 GB",
      categorySlugs: ["action"],
    },
    {
      title: "Garden of Echoes",
      slug: "garden-of-echoes",
      description: "Wander through a surreal dreamscape where floating islands drift in pastel skies. Solve environmental puzzles, collect echoes of forgotten memories, and restore the Garden to its former glory. A meditative exploration game that soothes the soul.",
      developer: "Ethereal Studio",
      publisher: "Dream Weaver",
      price: "24.99",
      coverImage: "/games/garden-echoes.jpg",
      bannerImage: "/games/garden-echoes.jpg",
      rating: "4.9",
      featured: false,
      trending: true,
      fileSize: "15 GB",
      categorySlugs: ["adventure", "simulation"],
    },
  ];

  for (const g of gameData) {
    const { categorySlugs, ...gameVals } = g;
    const result = await db.insert(games).values(gameVals);
    const gameId = Number(result[0].insertId);

    const catIds = categorySlugs
      .map((s) => catMap.get(s))
      .filter((id): id is number => id !== undefined);

    if (catIds.length > 0) {
      await db.insert(gameCategories).values(
        catIds.map((categoryId) => ({ gameId, categoryId }))
      );
    }
  }

  console.log("Games seeded");
  console.log("Seed complete!");
  await pool.end();
}

seed().catch(console.error);
