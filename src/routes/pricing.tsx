import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — PinMyAds" },
      { name: "description", content: "Transparent pricing for advertisers and space owners on PinMyAds." },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 pb-20 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] text-foreground">Simple, Transparent Pricing</h1>
          <p className="mt-4 text-lg text-muted-foreground">No hidden fees. Pay only for what you book.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wide">For Advertisers</h3>
            <p className="mt-4 text-3xl font-bold font-[var(--font-heading)] text-foreground">Free to Browse</p>
            <p className="mt-2 text-muted-foreground">Platform fee applied only on confirmed bookings</p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Browse all inventory</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Create campaigns</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Execution tracking</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Proof of execution</li>
            </ul>
          </div>
          <div className="bg-card rounded-2xl p-8 border-2 border-primary">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wide">For Space Owners</h3>
            <p className="mt-4 text-3xl font-bold font-[var(--font-heading)] text-foreground">Free to List</p>
            <p className="mt-2 text-muted-foreground">Commission deducted only on successful bookings</p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Unlimited listings</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Booking management</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Payout dashboard</li>
              <li className="flex items-center gap-2"><span className="text-success">✓</span> Analytics & insights</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
