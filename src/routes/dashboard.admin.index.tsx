import { createFileRoute, Link } from "@tanstack/react-router";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Building2, IndianRupee, ShoppingCart, Eye, LogOut, Lock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/dashboard/admin/")({
  head: () => ({
    meta: [{ title: "Admin Dashboard — PinMyAds" }],
  }),
  component: AdminDashboard,
});

const recentActivity = [
  { id: 1, action: "New space owner registered", user: "Rajesh Patel", time: "2 hours ago", type: "user" as const },
  { id: 2, action: "Booking confirmed", user: "Acme Corp", time: "3 hours ago", type: "booking" as const },
  { id: 3, action: "Listing pending approval", user: "Metro Ads", time: "5 hours ago", type: "listing" as const },
  { id: 4, action: "Payout processed", user: "City Boards", time: "6 hours ago", type: "payout" as const },
  { id: 5, action: "New advertiser signup", user: "TechStart Inc", time: "8 hours ago", type: "user" as const },
];

function typeToVariant(t: string) {
  if (t === "user") return "info" as const;
  if (t === "booking") return "success" as const;
  if (t === "listing") return "warning" as const;
  return "neutral" as const;
}

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold font-[var(--font-heading)] text-foreground">PinMyAds</span>
            <StatusBadge status="error" className="ml-2">Admin</StatusBadge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/admin/escrow">
                <Lock className="w-4 h-4 mr-1" /> Escrow
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">
                <LogOut className="w-4 h-4 mr-1" /> Logout
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Platform Overview</h1>
          <p className="text-muted-foreground mt-1">Monitor platform health and key metrics.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Users" value="3,450" icon={Users} trend={{ value: "120 this month", positive: true }} />
          <StatCard title="Total Listings" value="10,280" icon={Building2} trend={{ value: "340 new", positive: true }} />
          <StatCard title="Active Bookings" value="856" icon={ShoppingCart} />
          <StatCard title="Platform Revenue" value="₹1.2Cr" icon={IndianRupee} trend={{ value: "22% growth", positive: true }} />
        </div>

        {/* Escrow shortcut */}
        <div className="bg-card rounded-2xl border border-border p-6 mb-10 flex items-center gap-4 flex-wrap">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 min-w-[200px]">
            <h3 className="font-semibold text-foreground">Escrow Management</h3>
            <p className="text-sm text-muted-foreground">Monitor balance, release partner payouts, reconcile platform fees.</p>
          </div>
          <Button asChild>
            <Link to="/dashboard/admin/escrow">
              Open Escrow <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent activity */}
          <div className="bg-card rounded-2xl border border-border">
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Recent Activity</h2>
            </div>
            <div className="divide-y divide-border">
              {recentActivity.map((a) => (
                <div key={a.id} className="px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <StatusBadge status={typeToVariant(a.type)}>{a.type}</StatusBadge>
                    <div>
                      <p className="text-sm font-medium text-foreground">{a.action}</p>
                      <p className="text-xs text-muted-foreground">{a.user} · {a.time}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                </div>
              ))}
            </div>
          </div>

          {/* Pending approvals */}
          <div className="bg-card rounded-2xl border border-border">
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Pending Approvals</h2>
            </div>
            <div className="divide-y divide-border">
              {[
                { name: "Andheri Billboard", owner: "Metro Ads", type: "Listing" },
                { name: "Rajesh Kumar", owner: "rajesh@email.com", type: "KYC" },
                { name: "Pune Digital Screen", owner: "City Boards", type: "Listing" },
              ].map((item, i) => (
                <div key={i} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.owner} · {item.type}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="success" size="sm">Approve</Button>
                    <Button variant="outline" size="sm">Reject</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
