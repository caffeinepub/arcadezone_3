import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Bell,
  ChevronRight,
  Gamepad2,
  Search,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { Game } from "./backend.d";
import { useGetAllGames } from "./hooks/useQueries";

// Static fallback games used when backend returns empty or while loading
const FALLBACK_GAMES: Game[] = [
  {
    id: "1",
    title: "NEON RACER X",
    description:
      "Blast through neon-lit tunnels at impossible speeds. Dodge obstacles and rivals in this adrenaline-fueled cyberpunk racing experience.",
    genre: "Racing",
    imageUrl: "/assets/generated/game-neon-racer.dim_400x280.jpg",
    playUrl: "https://example.com/neon-racer",
  },
  {
    id: "2",
    title: "CYBER BRAWL",
    description:
      "Step into the underground fighting arenas of Neo-Tokyo. Master your robotic combatant's unique powers and rise to the top.",
    genre: "Fighting",
    imageUrl: "/assets/generated/game-cyber-brawl.dim_400x280.jpg",
    playUrl: "https://example.com/cyber-brawl",
  },
  {
    id: "3",
    title: "GALAXY STRIKE",
    description:
      "Command a neon warship through hostile star systems. Destroy enemy fleets and defend humanity's last outposts in deep space.",
    genre: "Shooter",
    imageUrl: "/assets/generated/game-galaxy-strike.dim_400x280.jpg",
    playUrl: "https://example.com/galaxy-strike",
  },
  {
    id: "4",
    title: "DUNGEON NEON",
    description:
      "Descend into cursed digital dungeons filled with rune-powered traps and ancient guardians. Loot rare artifacts to survive the depths.",
    genre: "RPG",
    imageUrl: "/assets/generated/game-dungeon-neon.dim_400x280.jpg",
    playUrl: "https://example.com/dungeon-neon",
  },
  {
    id: "5",
    title: "SHADOW RUN",
    description:
      "Move through rain-soaked rooftops in this precision platformer. One wrong step and the city's megacorp security force will end your run.",
    genre: "Platformer",
    imageUrl: "/assets/generated/game-shadow-run.dim_400x280.jpg",
    playUrl: "https://example.com/shadow-run",
  },
  {
    id: "6",
    title: "GRID BLASTER",
    description:
      "Solve electrifying grid puzzles under countdown pressure. Chain neon combos for massive score multipliers in this addictive arcade puzzler.",
    genre: "Puzzle",
    imageUrl: "/assets/generated/game-grid-blaster.dim_400x280.jpg",
    playUrl: "https://example.com/grid-blaster",
  },
];

const GENRE_COLORS: Record<string, string> = {
  Racing: "oklch(0.82 0.18 75)",
  Fighting: "oklch(0.65 0.28 320)",
  Shooter: "oklch(0.55 0.28 25)",
  RPG: "oklch(0.7 0.22 45)",
  Platformer: "oklch(0.75 0.2 90)",
  Puzzle: "oklch(0.72 0.2 155)",
  Action: "oklch(0.68 0.25 30)",
  Strategy: "oklch(0.6 0.2 230)",
};

function getGenreColor(genre: string) {
  return GENRE_COLORS[genre] ?? "oklch(0.65 0.28 25)";
}

function getGradientPlaceholder(_id: string, genre: string) {
  const hueMap: Record<string, string> = {
    Racing: "60, 80",
    Fighting: "300, 320",
    Shooter: "20, 40",
    RPG: "30, 60",
    Platformer: "80, 110",
    Puzzle: "150, 180",
  };
  const hues = hueMap[genre] ?? "20, 40";
  return `linear-gradient(135deg, oklch(0.2 0.12 ${hues.split(",")[0]}) 0%, oklch(0.12 0.08 ${hues.split(",")[1]}) 100%)`;
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Telegram"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function TelegramBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      data-ocid="telegram.panel"
      className="max-w-6xl mx-auto mb-8 rounded-2xl overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.13 0.07 20 / 0.98) 0%, oklch(0.10 0.05 15 / 0.98) 100%)",
        border: "1.5px solid oklch(0.82 0.18 75 / 0.6)",
        boxShadow:
          "0 0 24px oklch(0.82 0.18 75 / 0.3), 0 0 60px oklch(0.55 0.28 25 / 0.1), inset 0 0 30px oklch(0.82 0.18 75 / 0.04)",
      }}
    >
      {/* Animated top border glow */}
      <div
        className="h-0.5 w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.82 0.18 75 / 0.8), oklch(0.9 0.2 75 / 0.6), oklch(0.82 0.18 75 / 0.8), transparent)",
        }}
      />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5">
        {/* Left: Icon + Text */}
        <div className="flex items-center gap-4">
          {/* Telegram icon circle */}
          <div
            className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              background: "oklch(0.82 0.18 75 / 0.15)",
              border: "1.5px solid oklch(0.82 0.18 75 / 0.6)",
              boxShadow: "0 0 16px oklch(0.82 0.18 75 / 0.4)",
              color: "oklch(0.82 0.18 75)",
            }}
          >
            <TelegramIcon className="w-6 h-6" />
          </div>

          {/* Text block */}
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span
                className="inline-block text-xs font-orbitron font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                style={{
                  background: "oklch(0.82 0.18 75 / 0.15)",
                  border: "1px solid oklch(0.82 0.18 75 / 0.4)",
                  color: "oklch(0.82 0.18 75)",
                }}
              >
                ⚡ IPL TIPS
              </span>
            </div>
            <p
              className="font-orbitron font-bold text-base md:text-lg uppercase tracking-wide"
              style={{ color: "oklch(0.96 0.02 75)" }}
            >
              Join our Telegram channel to get tips on IPL games
            </p>
          </div>
        </div>

        {/* Right: CTA Button */}
        <a
          href="https://t.me/prokhelBet"
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="telegram.primary_button"
          className="flex-shrink-0 flex items-center gap-2.5 px-6 py-3 rounded-xl font-orbitron font-bold text-sm uppercase tracking-widest transition-all duration-200"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.82 0.18 75 / 0.25), oklch(0.55 0.28 25 / 0.2))",
            border: "1.5px solid oklch(0.82 0.18 75)",
            color: "oklch(0.82 0.18 75)",
            boxShadow: "0 0 16px oklch(0.82 0.18 75 / 0.4)",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background =
              "linear-gradient(135deg, oklch(0.82 0.18 75 / 0.4), oklch(0.55 0.28 25 / 0.3))";
            el.style.boxShadow = "0 0 28px oklch(0.82 0.18 75 / 0.7)";
            el.style.color = "oklch(0.96 0.1 75)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background =
              "linear-gradient(135deg, oklch(0.82 0.18 75 / 0.25), oklch(0.55 0.28 25 / 0.2))";
            el.style.boxShadow = "0 0 16px oklch(0.82 0.18 75 / 0.4)";
            el.style.color = "oklch(0.82 0.18 75)";
          }}
        >
          <TelegramIcon className="w-4 h-4" />
          Join Now
        </a>
      </div>
    </motion.div>
  );
}

function GameCard({ game, index }: { game: Game; index: number }) {
  const genreColor = getGenreColor(game.genre);

  return (
    <motion.article
      data-ocid={`games.item.${index + 1}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative flex flex-col rounded-xl overflow-hidden"
      style={{
        background: "oklch(0.11 0.04 20)",
        border: "1px solid oklch(0.22 0.06 20)",
        boxShadow: "0 4px 24px oklch(0 0 0 / 0.4)",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = `0 4px 30px ${genreColor.replace(")", " / 0.3)")}, 0 0 0 1px ${genreColor.replace(")", " / 0.5)")}`;
        el.style.borderColor = genreColor.replace(")", " / 0.5)");
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = "0 4px 24px oklch(0 0 0 / 0.4)";
        el.style.borderColor = "oklch(0.22 0.06 20)";
      }}
    >
      {/* Game Image */}
      <div className="relative overflow-hidden" style={{ height: "180px" }}>
        {game.imageUrl ? (
          <img
            src={game.imageUrl}
            alt={game.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ background: getGradientPlaceholder(game.id, game.genre) }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 40%, oklch(0.11 0.04 20) 100%)",
          }}
        />
        {/* Genre badge top-right */}
        <div className="absolute top-3 right-3">
          <span
            className="text-xs font-orbitron font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
            style={{
              background: `${genreColor.replace(")", " / 0.15)")}`,
              border: `1px solid ${genreColor.replace(")", " / 0.6)")}`,
              color: genreColor,
              boxShadow: `0 0 8px ${genreColor.replace(")", " / 0.3)")}`,
            }}
          >
            {game.genre}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <h3
          className="font-orbitron font-bold text-sm uppercase tracking-widest"
          style={{ color: "oklch(0.96 0.01 75)" }}
        >
          {game.title}
        </h3>
        <p
          className="text-xs leading-relaxed flex-1"
          style={{ color: "oklch(0.55 0.04 20)" }}
        >
          {game.description}
        </p>

        {/* Play Now Button */}
        <a
          href={game.playUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`games.primary_button.${index + 1}`}
          className="block w-full text-center text-xs font-orbitron font-bold uppercase tracking-widest py-2.5 rounded-lg"
          style={{
            background: `linear-gradient(135deg, ${genreColor.replace(")", " / 0.15)")}, oklch(0.55 0.28 25 / 0.1))`,
            border: `1.5px solid ${genreColor.replace(")", " / 0.7)")}`,
            color: genreColor,
            boxShadow: `0 0 10px ${genreColor.replace(")", " / 0.3)")}`,
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = `linear-gradient(135deg, ${genreColor.replace(")", " / 0.25)")}, oklch(0.55 0.28 25 / 0.2))`;
            el.style.boxShadow = `0 0 20px ${genreColor.replace(")", " / 0.6)")}`;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = `linear-gradient(135deg, ${genreColor.replace(")", " / 0.15)")}, oklch(0.55 0.28 25 / 0.1))`;
            el.style.boxShadow = `0 0 10px ${genreColor.replace(")", " / 0.3)")}`;
          }}
        >
          ▶ PLAY NOW
        </a>
      </div>
    </motion.article>
  );
}

function GameCardSkeleton({ index: _index }: { index: number }) {
  return (
    <div
      data-ocid="games.loading_state"
      className="rounded-xl overflow-hidden"
      style={{
        background: "oklch(0.11 0.04 20)",
        border: "1px solid oklch(0.22 0.06 20)",
      }}
    >
      <Skeleton
        className="w-full"
        style={{ height: "180px", background: "oklch(0.15 0.05 20)" }}
      />
      <div className="p-4 space-y-3">
        <Skeleton
          className="h-4 w-3/4"
          style={{ background: "oklch(0.15 0.05 20)" }}
        />
        <Skeleton
          className="h-3 w-full"
          style={{ background: "oklch(0.13 0.04 20)" }}
        />
        <Skeleton
          className="h-3 w-5/6"
          style={{ background: "oklch(0.13 0.04 20)" }}
        />
        <Skeleton
          className="h-9 w-full rounded-lg"
          style={{ background: "oklch(0.15 0.05 20)" }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const { data: backendGames, isLoading } = useGetAllGames();
  const games =
    backendGames && backendGames.length > 0 ? backendGames : FALLBACK_GAMES;

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.12 0.08 20)" }}>
      {/* Header */}
      <header className="sticky top-0 z-50 px-4 py-4">
        <div
          className="max-w-6xl mx-auto flex items-center justify-between px-5 py-3 rounded-full"
          style={{
            background: "oklch(0.10 0.05 20 / 0.9)",
            backdropFilter: "blur(16px)",
            border: "1px solid oklch(0.82 0.18 75 / 0.35)",
            boxShadow:
              "0 0 20px oklch(0.82 0.18 75 / 0.15), 0 4px 20px oklch(0 0 0 / 0.4)",
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div
              className="p-1.5 rounded-lg"
              style={{
                background: "oklch(0.82 0.18 75 / 0.1)",
                border: "1px solid oklch(0.82 0.18 75 / 0.4)",
              }}
            >
              <Gamepad2
                className="w-5 h-5"
                style={{ color: "oklch(0.82 0.18 75)" }}
              />
            </div>
            <span
              className="font-orbitron font-black text-base uppercase tracking-widest"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.18 75), oklch(0.55 0.28 25))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ARCADE ZONE
            </span>
          </div>

          {/* Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6"
            data-ocid="nav.section"
          >
            {["GAMES", "LEADERBOARD", "COMMUNITY"].map((link) => (
              <button
                key={link}
                type="button"
                data-ocid="nav.link"
                className="font-orbitron text-xs font-semibold uppercase tracking-widest transition-colors duration-200"
                style={{ color: "oklch(0.55 0.04 20)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.82 0.18 75)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.55 0.04 20)";
                }}
              >
                {link}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid="nav.search_input"
              className="p-2 rounded-full transition-colors duration-200"
              style={{ color: "oklch(0.55 0.04 20)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "oklch(0.82 0.18 75)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "oklch(0.55 0.04 20)";
              }}
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-ocid="nav.toggle"
              className="p-2 rounded-full transition-colors duration-200"
              style={{ color: "oklch(0.55 0.04 20)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "oklch(0.55 0.28 25)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "oklch(0.55 0.04 20)";
              }}
            >
              <Bell className="w-4 h-4" />
            </button>
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: "oklch(0.65 0.2 60 / 0.15)",
                border: "1px solid oklch(0.65 0.2 60 / 0.4)",
              }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-orbitron font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.82 0.18 75), oklch(0.55 0.28 25))",
                  color: "oklch(0.08 0.04 20)",
                }}
              >
                C
              </div>
              <span
                className="hidden sm:block font-orbitron text-xs"
                style={{ color: "oklch(0.82 0.18 75)" }}
              >
                CyberByte
              </span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Telegram Banner — TOP */}
        <section className="px-6 pt-6 pb-0">
          <TelegramBanner />
        </section>

        {/* Hero Section */}
        <section className="relative px-6 pt-4 pb-16 overflow-hidden">
          {/* Retro grid background */}
          <div
            className="absolute inset-0 retro-grid"
            style={{ opacity: 0.4 }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.55 0.28 25 / 0.08) 0%, transparent 70%)",
            }}
          />

          <div className="relative max-w-6xl mx-auto">
            <div
              className="rounded-2xl p-8 md:p-12 overflow-hidden"
              style={{
                background: "oklch(0.10 0.05 20 / 0.7)",
                backdropFilter: "blur(10px)",
                border: "1px solid oklch(0.82 0.18 75 / 0.3)",
                boxShadow:
                  "0 0 40px oklch(0.82 0.18 75 / 0.1), 0 0 80px oklch(0.55 0.28 25 / 0.05)",
              }}
            >
              <div className="grid md:grid-cols-2 gap-10 items-center">
                {/* Left */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  className="space-y-6"
                >
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-orbitron font-semibold uppercase tracking-widest"
                    style={{
                      background: "oklch(0.82 0.18 75 / 0.1)",
                      border: "1px solid oklch(0.82 0.18 75 / 0.4)",
                      color: "oklch(0.82 0.18 75)",
                    }}
                  >
                    <Zap className="w-3 h-3" />
                    Season 7 Now Live
                  </div>

                  <h1
                    className="font-orbitron font-black text-4xl md:text-5xl lg:text-6xl uppercase leading-none tracking-tight"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.96 0.01 75) 0%, oklch(0.82 0.18 75) 50%, oklch(0.55 0.28 25) 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    PLAY.
                    <br />
                    COMPETE.
                    <br />
                    DOMINATE.
                  </h1>

                  <p
                    className="text-base leading-relaxed max-w-md"
                    style={{ color: "oklch(0.55 0.04 20)" }}
                  >
                    The ultimate cyberpunk arcade portal. Discover cutting-edge
                    games, climb the leaderboards, and forge your legend in the
                    neon-lit digital arena.
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href="#games"
                      data-ocid="hero.primary_button"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-orbitron font-bold text-sm uppercase tracking-widest transition-all duration-200"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.82 0.18 75 / 0.2), oklch(0.55 0.28 25 / 0.2))",
                        border: "1.5px solid oklch(0.82 0.18 75)",
                        color: "oklch(0.82 0.18 75)",
                        boxShadow: "0 0 15px oklch(0.82 0.18 75 / 0.4)",
                      }}
                    >
                      Browse Games <ChevronRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      data-ocid="hero.secondary_button"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-orbitron font-bold text-sm uppercase tracking-widest transition-all duration-200"
                      style={{
                        background: "transparent",
                        border: "1.5px solid oklch(0.55 0.04 20 / 0.4)",
                        color: "oklch(0.77 0.04 20)",
                      }}
                    >
                      <Trophy className="w-4 h-4" /> Leaderboard
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-8 pt-2">
                    {[
                      { value: "240+", label: "GAMES" },
                      { value: "1.4M", label: "PLAYERS" },
                      { value: "98K", label: "ONLINE NOW" },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <div
                          className="font-orbitron font-black text-xl"
                          style={{ color: "oklch(0.82 0.18 75)" }}
                        >
                          {stat.value}
                        </div>
                        <div
                          className="text-xs font-orbitron tracking-widest"
                          style={{ color: "oklch(0.45 0.04 20)" }}
                        >
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Right — arcade cabinet illustration using CSS */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="hidden md:flex justify-center items-center"
                >
                  <div className="relative">
                    {/* Outer glow ring */}
                    <div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background:
                          "radial-gradient(ellipse 80% 80% at 50% 50%, oklch(0.55 0.28 25 / 0.2) 0%, transparent 70%)",
                        filter: "blur(20px)",
                      }}
                    />
                    {/* Arcade Cabinet */}
                    <div
                      className="relative rounded-2xl overflow-hidden animate-pulse-neon"
                      style={{
                        width: "280px",
                        height: "360px",
                        background:
                          "linear-gradient(180deg, oklch(0.14 0.06 20) 0%, oklch(0.09 0.04 20) 100%)",
                        border: "2px solid oklch(0.82 0.18 75 / 0.5)",
                        boxShadow:
                          "0 0 30px oklch(0.82 0.18 75 / 0.3), 0 0 60px oklch(0.55 0.28 25 / 0.15)",
                      }}
                    >
                      {/* Screen */}
                      <div
                        className="mx-auto mt-8 rounded-xl overflow-hidden retro-grid"
                        style={{
                          width: "220px",
                          height: "180px",
                          background: "oklch(0.06 0.03 20)",
                          border: "2px solid oklch(0.82 0.18 75 / 0.6)",
                          boxShadow:
                            "0 0 20px oklch(0.82 0.18 75 / 0.4), inset 0 0 20px oklch(0.82 0.18 75 / 0.05)",
                        }}
                      >
                        <div className="flex items-center justify-center h-full">
                          <span
                            className="font-orbitron font-black text-2xl animate-flicker"
                            style={{
                              color: "oklch(0.82 0.18 75)",
                              textShadow: "0 0 20px oklch(0.82 0.18 75 / 0.8)",
                            }}
                          >
                            ARCADE
                          </span>
                        </div>
                      </div>
                      {/* Controls */}
                      <div className="flex justify-center gap-6 mt-8">
                        {/* D-pad */}
                        <div className="grid grid-cols-3 gap-1">
                          {(
                            [
                              ["tl", false],
                              ["tm", true],
                              ["tr", false],
                              ["ml", true],
                              ["mm", true],
                              ["mr", true],
                              ["bl", false],
                              ["bm", true],
                              ["br", false],
                            ] as [string, boolean][]
                          ).map(([pos, visible]) =>
                            visible ? (
                              <div
                                key={pos}
                                className="w-5 h-5 rounded-sm"
                                style={{
                                  background: "oklch(0.22 0.06 20)",
                                  border: "1px solid oklch(0.35 0.08 20)",
                                }}
                              />
                            ) : (
                              <div key={pos} />
                            ),
                          )}
                        </div>
                        {/* Buttons */}
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { color: "oklch(0.55 0.28 25)", id: "btn-a" },
                            { color: "oklch(0.82 0.18 75)", id: "btn-b" },
                            { color: "oklch(0.75 0.2 90)", id: "btn-c" },
                            { color: "oklch(0.65 0.2 60)", id: "btn-d" },
                          ].map(({ color, id }) => (
                            <div
                              key={id}
                              className="w-7 h-7 rounded-full"
                              style={{
                                background: color.replace(")", " / 0.3)"),
                                border: `2px solid ${color}`,
                                boxShadow: `0 0 8px ${color.replace(")", " / 0.5)")}`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Games Grid Section */}
        <section id="games" className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2
                  className="font-orbitron font-black text-2xl md:text-3xl uppercase tracking-widest"
                  style={{ color: "oklch(0.96 0.01 75)" }}
                >
                  POPULAR{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.82 0.18 75), oklch(0.55 0.28 25))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    ARCADE GAMES
                  </span>
                </h2>
                <p
                  className="mt-1 text-sm font-orbitron"
                  style={{ color: "oklch(0.45 0.04 20)" }}
                >
                  {games.length} TITLES AVAILABLE
                </p>
              </div>
              <div
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-orbitron uppercase tracking-wider"
                style={{
                  background: "oklch(0.11 0.04 20)",
                  border: "1px solid oklch(0.22 0.06 20)",
                  color: "oklch(0.55 0.04 20)",
                }}
              >
                <Users className="w-3.5 h-3.5" />
                98,421 Online
              </div>
            </motion.div>

            {/* Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {(["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"] as const).map(
                  (k, i) => (
                    <GameCardSkeleton key={k} index={i} />
                  ),
                )}
              </div>
            ) : games.length === 0 ? (
              <div
                data-ocid="games.empty_state"
                className="flex flex-col items-center justify-center py-24 rounded-2xl"
                style={{
                  background: "oklch(0.10 0.05 20)",
                  border: "1px dashed oklch(0.22 0.06 20)",
                }}
              >
                <Gamepad2
                  className="w-16 h-16 mb-4"
                  style={{ color: "oklch(0.35 0.06 20)" }}
                />
                <p
                  className="font-orbitron text-sm uppercase tracking-widest"
                  style={{ color: "oklch(0.45 0.04 20)" }}
                >
                  No games available yet
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {games.map((game, i) => (
                  <GameCard key={game.id} game={game} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="border-t px-6 py-8"
        style={{
          borderColor: "oklch(0.22 0.06 20)",
          background: "oklch(0.09 0.05 20)",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Gamepad2
              className="w-5 h-5"
              style={{ color: "oklch(0.82 0.18 75)" }}
            />
            <span
              className="font-orbitron font-black text-sm uppercase tracking-widest"
              style={{ color: "oklch(0.82 0.18 75)" }}
            >
              ARCADE ZONE
            </span>
          </div>
          <p
            className="text-xs font-orbitron uppercase tracking-wider"
            style={{ color: "oklch(0.35 0.04 20)" }}
          >
            Level up your game. Dominate the leaderboard.
          </p>
          <p className="text-xs" style={{ color: "oklch(0.35 0.04 20)" }}>
            © {new Date().getFullYear()}. Built with ❤ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              style={{ color: "oklch(0.55 0.28 25)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
