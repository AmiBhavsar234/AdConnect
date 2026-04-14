import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { MapPin, BarChart3, Shield, Zap, Building2, Eye, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <MapPin className="w-3.5 h-3.5" />
                India's #1 OOH Advertising Marketplace
              </span>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-extrabold font-[var(--font-heading)] text-foreground leading-tight tracking-tight"
            >
              Pin Your Ads.{" "}
              <span className="text-primary">Own the Streets.</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Connect with premium outdoor advertising spaces across India.
              Browse, book, and track billboards, hoardings & digital displays — all in one platform.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/login">
                  Start as Advertiser
                  <ArrowRight className="w-5 h-5 ml-1" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/login">List Your Space</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { label: "Cities", value: "50+" },
              { label: "Ad Spaces", value: "10,000+" },
              { label: "Campaigns Run", value: "2,500+" },
              { label: "Space Owners", value: "1,200+" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold font-[var(--font-heading)] text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-heading)] text-foreground">How PinMyAds Works</h2>
            <p className="mt-3 text-muted-foreground text-lg">Three simple steps to launch your outdoor campaign</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Browse & Discover",
                desc: "Explore thousands of ad spaces with map view, filters by location, format, and budget.",
                icon: Eye,
              },
              {
                step: "02",
                title: "Book & Confirm",
                desc: "Shortlist assets, review pricing breakdown, and confirm your campaign booking.",
                icon: Building2,
              },
              {
                step: "03",
                title: "Track & Verify",
                desc: "Monitor execution with timeline tracking, geo-tagged proof of execution photos.",
                icon: BarChart3,
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-background rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="text-sm font-bold text-primary mb-4">{item.step}</div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-[var(--font-heading)] text-foreground">{item.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-heading)] text-foreground">Built for Scale</h2>
            <p className="mt-3 text-muted-foreground text-lg">Everything you need to run outdoor advertising at scale</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: MapPin, title: "Map-Based Discovery", desc: "Find ad spaces on an interactive map with precise location data." },
              { icon: BarChart3, title: "Campaign Analytics", desc: "Track impressions, reach, and ROI with detailed dashboards." },
              { icon: Shield, title: "Verified Spaces", desc: "All listings are verified with KYC and quality checks." },
              { icon: Zap, title: "Instant Booking", desc: "Book ad spaces in minutes with transparent pricing." },
              { icon: Building2, title: "Multi-Asset Campaigns", desc: "Book multiple spaces across cities in a single campaign." },
              { icon: Eye, title: "Proof of Execution", desc: "Geo-tagged, timestamped photos for every campaign." },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-primary rounded-3xl p-12 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-heading)] text-primary-foreground">
            Ready to Pin Your Ads?
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Join thousands of advertisers and space owners transforming outdoor advertising in India.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="heroOutline" size="xl" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link to="/login">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
