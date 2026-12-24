import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { bannerUrl, categories, coverUrl, games, type Game } from "@/data/games";
import { SectionHeading } from "./SectionHeading";

function Availability({ game }: { game: Game }) {
  return game.available ? (
    <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground">
      Available
    </span>
  ) : (
    <span className="rounded-full border border-border-strong px-2.5 py-1 text-xs font-semibold text-muted-foreground">
      Ask about availability
    </span>
  );
}

function GameCard({ game, onOpen }: { game: Game; onOpen: () => void }) {
  const cover = coverUrl(game.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-border-strong">
      <div className="relative aspect-2/3 overflow-hidden bg-background">
        {cover ? (
          <img
            src={cover}
            alt={`${game.title} cover`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-items-center bg-linear-to-br from-card to-background p-4 text-center">
            <span className="font-display text-2xl font-bold uppercase">{game.title}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="line-clamp-2 text-lg leading-tight font-bold sm:text-xl">{game.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{game.genre}</p>
        <button
          type="button"
          onClick={onOpen}
          className="btn btn-outline mt-3 min-h-10 w-full px-3 text-sm"
          aria-label={`View details for ${game.title}`}
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export function GameCollection({
  query,
  category,
  onQueryChange,
  onCategoryChange,
}: {
  query: string;
  category: string;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}) {
  const [text, setText] = useState(query);
  const [selected, setSelected] = useState<Game | null>(null);

  const results = useMemo(() => {
    const needle = text.trim().toLowerCase();
    return games.filter((game) => {
      const inCategory = !category || game.categories.some((item) => item === category);
      const matches =
        !needle ||
        game.title.toLowerCase().includes(needle) ||
        game.genre.toLowerCase().includes(needle);
      return inCategory && matches;
    });
  }, [text, category]);

  const selectedBanner = selected ? bannerUrl(selected.id) : undefined;

  return (
    <section id="games" className="scroll-mt-16 bg-card/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The library"
          title="Explore the game collection"
          text="Search by title or pick a category to find your next favourite."
        />

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={text}
              onChange={(event) => {
                setText(event.target.value);
                onQueryChange(event.target.value.trim());
              }}
              placeholder="Search games"
              aria-label="Search games"
              className="h-12 rounded-lg border-border-strong bg-background pl-10 text-base"
            />
          </div>

          <div
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:justify-end"
            role="group"
            aria-label="Filter by category"
          >
            {["", ...categories].map((item) => {
              const active = item === category;
              return (
                <button
                  key={item || "all"}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(item)}
                  className={`h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-strong text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {item || "All"}
                </button>
              );
            })}
          </div>
        </div>

        {results.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {results.map((game) => (
              <GameCard key={game.id} game={game} onOpen={() => setSelected(game)} />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
            No games match your search.
          </p>
        )}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90svh] overflow-y-auto border-border-strong p-0 sm:max-w-xl">
          {selected ? (
            <>
              {selectedBanner ? (
                <img
                  src={selectedBanner}
                  alt={`${selected.title} artwork`}
                  className="aspect-21/9 w-full rounded-t-lg object-cover"
                />
              ) : null}
              <div className="space-y-4 p-5 sm:p-6">
                <DialogHeader className="text-left">
                  <DialogTitle className="font-display text-3xl font-extrabold tracking-wide uppercase">
                    {selected.title}
                  </DialogTitle>
                  <DialogDescription className="text-base">
                    {selected.description}
                  </DialogDescription>
                </DialogHeader>
                <dl className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Genre</dt>
                    <dd className="font-semibold">{selected.genre}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Developer</dt>
                    <dd className="font-semibold">{selected.developer}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Released</dt>
                    <dd className="font-semibold">{selected.year}</dd>
                  </div>
                </dl>
                <Availability game={selected} />
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
