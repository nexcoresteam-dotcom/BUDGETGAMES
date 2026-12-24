import { features, steps } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The difference" title="Why choose Budget Play?" />
        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
            >
              <span className="grid size-12 place-items-center rounded-lg bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-2xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-card/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How it works" title="Get started in 3 simple steps" />
        <Reveal className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-6">
          {steps.map((step) => (
            <article
              key={step.number}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8"
            >
              <span className="text-gradient-brand font-display text-7xl leading-none font-extrabold opacity-90">
                {step.number}
              </span>
              <step.icon
                className="absolute top-6 right-6 size-10 text-muted-foreground/40 sm:top-8 sm:right-8"
                aria-hidden="true"
              />
              <h3 className="mt-6 text-3xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
