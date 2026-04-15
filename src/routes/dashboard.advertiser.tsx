import { createFileRoute, Link, Outlet, useMatch } from "@tanstack/react-router";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { MapPin, BarChart3, Clock, CheckCircle, Plus, Eye, ArrowRight, LogOut } from "lucide-react";

export const Route = createFileRoute("/dashboard/advertiser")({
  head: () => ({
    meta: [{ title: "Advertiser Dashboard — PinMyAds" }],
  }),
  component: AdvertiserDashboard,
});

const recentCampaigns = [
  { id: 1, name: "Mumbai Metro Billboard Campaign", location: "Mumbai, MH", status: "active" as const, budget: "₹2,50,000", date: "Mar 15 – Apr 15" },
  { id: 2, name: "Delhi Highway Hoarding", location: "Delhi NCR", status: "completed" as const, budget: "₹1,80,000", date: "Feb 1 – Mar 1" },
  { id: 3, name: "Bangalore Tech Park Digital", location: "Bengaluru, KA", status: "pending" as const, budget: "₹3,20,000", date: "Apr 20 – May 20" },
  { id: 4, name: "Hyderabad Bus Shelter Ads", location: "Hyderabad, TS", status: "active" as const, budget: "₹95,000", date: "Apr 1 – Apr 30" },
];

function statusToVariant(s: string) {
  if (s === "active") return "success" as const;
  if (s === "completed") return "info" as const;
  return "warning" as const;
}

function AdvertiserDashboard() {
  // Check if we're on a child route — if so, render Outlet instead of dashboard content
  const isChildRoute = (() => {
    try {
      useMatch({ from: "/dashboard/advertiser/new-campaign" });
      return true;
    } catch {
      return false;
    }
  })();

  if (isChildRoute) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold font-[var(--font-heading)] text-foreground">PinMyAds</span>
            <StatusBadge status="info" className="ml-2">Advertiser</StatusBadge>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">
                <LogOut className="w-4 h-4 mr-1" /> Logout
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back! Here's your campaign overview.</p>
          </div>
          <Button size="lg" asChild>
            <Link to="/dashboard/advertiser/new-campaign">
              <Plus className="w-4 h-4 mr-1" /> New Campaign
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="Active Campaigns" value={5} icon={BarChart3} trend={{ value: "12% this month", positive: true }} />
          <StatCard title="Completed" value={23} icon={CheckCircle} subtitle="All time" />
          <StatCard title="Pending Approval" value={2} icon={Clock} />
          <StatCard title="Total Spend" value="₹18.5L" icon={BarChart3} trend={{ value: "8% vs last month", positive: true }} />
        </div>

        {/* Recent campaigns */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Recent Campaigns</h2>
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Campaign</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Location</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Duration</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Budget</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {recentCampaigns.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground text-sm">{c.name}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{c.location}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{c.date}</td>
                    <td className="px-6 py-4 text-foreground text-sm font-medium">{c.budget}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={statusToVariant(c.status)}>{c.status}</StatusBadge>
                    </td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
