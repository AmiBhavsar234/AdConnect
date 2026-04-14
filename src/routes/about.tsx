import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — PinMyAds" },
      { name: "description", content: "Learn about PinMyAds, India's leading B2B outdoor advertising marketplace." },
      { property: "og:title", content: "About — PinMyAds" },
      { property: "og:description", content: "Learn about PinMyAds, India's leading B2B outdoor advertising marketplace." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 pb-20 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] text-foreground">About PinMyAds</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          PinMyAds is India's first B2B marketplace connecting advertisers with outdoor advertising space owners.
          We're building the infrastructure to make OOH advertising accessible, transparent, and data-driven.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="text-xl font-semibold font-[var(--font-heading)] text-foreground">Our Mission</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              To democratize outdoor advertising in India by creating a transparent, efficient, and technology-driven marketplace.
            </p>
          </div>
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="text-xl font-semibold font-[var(--font-heading)] text-foreground">Our Vision</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              A world where every business — from startups to enterprises — can access premium outdoor advertising with complete transparency.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
