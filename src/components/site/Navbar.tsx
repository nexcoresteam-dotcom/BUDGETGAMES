import { useState } from "react";
import { Menu, X } from "lucide-react";
import { links, navItems } from "@/data/site";
import budgetPlayLogo from "@/assets/file_00000000c0089206895c7e55026f4632.png";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-24 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        <a
          href="#home"
          aria-label="BUDGET PLAY home"
          onClick={() => setOpen(false)}
          className="z-10 flex items-center"
        >
          <span className="text-sm font-bold sm:text-base">MENU</span>
        </a>

        <a
          href="#home"
          aria-label="BUDGET PLAY home"
          onClick={() => setOpen(false)}
          className="absolute left-1/2 -translate-x-1/2"
        >
          <img
            src={budgetPlayLogo}
            alt="BUDGET PLAY"
            className="size-20 rounded-full object-contain sm:size-24"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="z-10 flex items-center gap-2">
          <a
            href={links.getStarted}
            className="btn btn-primary hidden min-h-10 px-5 text-sm sm:inline-flex"
          >
            Get Started
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg border border-border text-foreground transition-colors hover:bg-accent lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-border bg-background px-4 pt-2 pb-5 sm:px-6 lg:hidden"
          aria-label="Mobile"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center border-b border-border font-display text-lg font-bold tracking-wider uppercase"
            >
              {item.label}
            </a>
          ))}

          <a
            href={links.getStarted}
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-4 w-full"
          >
            Get Started
          </a>
        </nav>
      ) : null}
    </header>
  );
}
