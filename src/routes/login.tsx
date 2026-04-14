import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — PinMyAds" },
      { name: "description", content: "Log in to PinMyAds to manage your advertising campaigns." },
    ],
  }),
  component: LoginPage,
});

type Role = "advertiser" | "owner" | "admin";

function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState<Role>("advertiser");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "advertiser") navigate({ to: "/dashboard/advertiser" });
    else if (role === "owner") navigate({ to: "/dashboard/owner" });
    else navigate({ to: "/dashboard/admin" });
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
        <div className="relative z-10 text-primary-foreground">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold font-[var(--font-heading)]">PinMyAds</span>
          </div>
          <h2 className="text-4xl font-bold font-[var(--font-heading)] leading-tight">
            India's Largest OOH<br />Advertising Marketplace
          </h2>
          <p className="mt-4 text-primary-foreground/70 text-lg max-w-md leading-relaxed">
            Connect with 10,000+ advertising spaces across 50+ cities. Book billboards, hoardings & digital displays.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6">
            <div><p className="text-2xl font-bold">50+</p><p className="text-sm opacity-70">Cities</p></div>
            <div><p className="text-2xl font-bold">10K+</p><p className="text-sm opacity-70">Spaces</p></div>
            <div><p className="text-2xl font-bold">2.5K+</p><p className="text-sm opacity-70">Campaigns</p></div>
          </div>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 -right-20 w-80 h-80 rounded-full bg-primary-foreground" />
          <div className="absolute -bottom-10 left-10 w-60 h-60 rounded-full bg-primary-foreground" />
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-[var(--font-heading)] text-foreground">PinMyAds</span>
          </div>

          <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {isSignup ? "Join the PinMyAds marketplace" : "Log in to your PinMyAds account"}
          </p>

          {/* Role selector */}
          <div className="mt-6 grid grid-cols-3 gap-2 bg-muted rounded-xl p-1">
            {([
              { key: "advertiser" as Role, label: "Advertiser" },
              { key: "owner" as Role, label: "Space Owner" },
              { key: "admin" as Role, label: "Admin" },
            ]).map((r) => (
              <button
                key={r.key}
                onClick={() => setRole(r.key)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  role === r.key
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignup && (
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="First name" className="rounded-xl h-11" />
                <Input placeholder="Last name" className="rounded-xl h-11" />
              </div>
            )}
            <Input placeholder="Email address" type="email" className="rounded-xl h-11" />
            <Input placeholder="Password" type="password" className="rounded-xl h-11" />
            {isSignup && (
              <Input placeholder="Confirm password" type="password" className="rounded-xl h-11" />
            )}
            <Button className="w-full" size="lg" type="submit">
              {isSignup ? "Create Account" : "Log In"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="text-primary font-medium hover:underline"
            >
              {isSignup ? "Log in" : "Sign up"}
            </button>
          </p>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
