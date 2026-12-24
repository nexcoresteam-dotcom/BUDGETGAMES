
import { createFileRoute } from "@tanstack/react-router";
import { BannerShowcase } from "@/components/site/BannerShowcase";
import { Faq } from "@/components/site/Faq";
import { Features, HowItWorks } from "@/components/site/Features";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Pricing } from "@/components/site/Pricing";

// The home route ships no og:image, so hosting can inject
// the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "BUDGET PLAY — Your Next Game. Your Next Adventure.",
      },
      {
        name: "description",
        content:
          "Discover an incredible collection of games with BUDGET PLAY. Explore gaming, compare plans and get started with BUDGET PLAY.",
      },
      {
        property: "og:title",
        content: "BUDGET PLAY — Your Next Game. Your Next Adventure.",
      },
      {
        property: "og:description",
        content:
          "Discover an incredible collection of games with BUDGET PLAY.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        <Hero />

        {/* Cinematic Moving Game Banners */}
        <BannerShowcase />

        <Features />

        <HowItWorks />

        <Pricing />

        <Faq />
      </main>

      <Footer />
    </div>
  );
}
