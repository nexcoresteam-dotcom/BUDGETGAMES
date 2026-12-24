import { useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { bannerUrl, games, type Game } from "@/data/games";

function Banner({ game, size }: { game: Game; size: "lg" | "md" }) {
  const url = bannerUrl(game.id);
  const width =
    size === "lg"
      ? "w-[82vw] sm:w-[460px] lg:w-[620px]"
      : "w-[64vw] sm:w-[360px] lg:w-[480px]";

  return (
    <div className="shrink-0 pr-3 sm:pr-5">
      <figure
        className={`group relative ${width} aspect-21/9 overflow-hidden rounded-xl border border-border bg-card shadow-(--shadow-card)`}
      >
        {url ? (
          <img
            src={url}
            alt={`${game.title} artwork`}
            loading="lazy"
            draggable={false}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-items-center bg-linear-to-br from-card to-background" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-5">
          <span className="min-w-0 truncate font-display text-lg font-bold tracking-wide uppercase sm:text-2xl">
            {game.title}
          </span>
          <span className="hidden shrink-0 text-xs font-semibold tracking-widest text-muted-foreground uppercase sm:block">
            {game.genre}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

function Row({
  items,
  size,
  reverse,
  duration,
  paused,
}: {
  items: Game[];
  size: "lg" | "md";
  reverse: boolean;
  duration: string;
  paused: boolean;
}) {
  const [held, setHeld] = useState(false);

  return (
    <div
      className="marquee"
      data-paused={paused || held}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setHeld(false)}
      onTouchCancel={() => setHeld(false)}
    >
      <div
        className="marquee-track"
        data-reverse={reverse}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy === 1}>
            {items.map((game) => (
              <Banner key={game.id} game={game} size={size} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BannerShowcase() {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(games.length / 2);
  const secondRow = [...games.slice(half), ...games.slice(0, half)].reverse();

  return (
    <section aria-label="Featured game artwork" className="relative py-14 sm:py-20">
      <div className="mx-auto mb-8 flex max-w-7xl items-end justify-between gap-4 px-4 sm:mb-10 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="font-display text-sm font-bold tracking-[0.3em] text-primary uppercase">
            Now showing
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">Worlds worth getting lost in</h2>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-border-strong px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>

      <div className="space-y-3 sm:space-y-5">
        <Row items={games} size="lg" reverse={false} duration="110s" paused={paused} />
        <Row items={secondRow} size="md" reverse duration="130s" paused={paused} />
      </div>
    </section>
  );
}
