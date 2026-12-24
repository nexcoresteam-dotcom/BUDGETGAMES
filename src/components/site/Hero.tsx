import { ArrowRight, Compass } from "lucide-react";
import heroArt from "@/assets/hero.jpg.asset.json";
import { links } from "@/data/site";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <img
        src={heroArt.url}
        alt="Elden Ring key art: a lone warrior kneeling before a glowing golden tree"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[62%_center] lg:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-background/25" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/95 via-background/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[720px] lg:px-8">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-background/50 px-3 py-1.5 font-display text-xs font-bold tracking-[0.25em] uppercase sm:text-sm">
          <span className="bg-gradient-brand size-2 rounded-full" />
          Premium gaming, budget friendly
        </p>

        <h1 className="mt-6 text-[clamp(3.1rem,11vw,7.5rem)] font-extrabold">
          Your next game.
          <br />
          <span className="text-gradient-brand">Your next adventure.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-xl">
          Discover an incredible collection of games with BUDGET PLAY.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#games" className="btn btn-primary sm:min-h-14 sm:px-8 sm:text-lg">
            <Compass className="size-5" />
            Explore Games
          </a>
          <a href={links.getStarted} className="btn btn-outline sm:min-h-14 sm:px-8 sm:text-lg">
            Get Started
            <ArrowRight className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
