import { brand, links, navItems } from "@/data/site";
import { Logo } from "./Logo";

const socials = [
  {
    label: "Facebook",
    href: links.facebook,
    path: "M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.800v2.400H8v3h2.700V21z",
  },
  {
    label: "Discord",
    href: links.discord,
    path: "M19.3 5.3A16.9 16.9 0 0 0 15.1 4l-.5 1.100a15.600 15.600 0 0 0-4.700 0L9.400 4a16.900 16.900 0 0 0-4.200 1.300C2.500 9.300 1.800 13.200 2.200 17a17 17 0 0 0 5.200 2.600l1.100-1.800a11 11 0 0 1-1.800-.9l.4-.3a12.100 12.100 0 0 0 10.300 0l.4.300a11 11 0 0 1-1.800.900l1.100 1.800a17 17 0 0 0 5.200-2.600c.5-4.400-.8-8.300-3-11.700zM9 14.600c-1 0-1.800-.9-1.800-2s.8-2 1.800-2 1.900.9 1.800 2c0 1.100-.8 2-1.800 2zm6 0c-1 0-1.800-.9-1.800-2s.8-2 1.800-2 1.900.9 1.800 2c0 1.100-.8 2-1.800 2z",
  },
  {
    label: "TikTok",
    href: links.tiktok,
    path: "M16.500 3h-3v12.200a2.600 2.600 0 1 1-2.600-2.600c.3 0 .5 0 .800.100V9.600a5.700 5.700 0 1 0 4.800 5.600V9a7 7 0 0 0 4 1.300v-3A4 4 0 0 1 16.500 3z",
  },
  {
    label: "YouTube",
    href: links.youtube,
    path: "M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.300 5 12 5 12 5s-6.300 0-7.800.400a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.400 4.800a2.500 2.500 0 0 0 1.800 1.800C5.700 19 12 19 12 19s6.300 0 7.800-.400a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {brand.description}
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-lg font-bold tracking-widest">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-lg font-bold tracking-widest">Follow us</h3>
          <ul className="mt-4 flex gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  className="grid size-11 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
          © 2026 BUDGET PLAY. All rights reserved. All game titles, artwork and trademarks belong
          to their respective owners and are shown for showcase purposes only.
        </p>
      </div>
    </footer>
  );
}
