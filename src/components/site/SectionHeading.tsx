import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="font-display text-sm font-bold tracking-[0.3em] text-primary uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl lg:text-6xl">{title}</h2>
      {text ? <p className="mt-4 text-base text-muted-foreground sm:text-lg">{text}</p> : null}
    </Reveal>
  );
}
