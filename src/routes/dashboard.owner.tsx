import { createFileRoute, Link, Outlet, useMatch } from "@tanstack/react-router";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { MapPin, Building2, IndianRupee, CalendarCheck, Plus, Eye, ArrowRight, LogOut, ClipboardList, Camera, Wallet, Star } from "lucide-react";

export const Route = createFileRoute("/dashboard/owner")({
  head: () => ({
    meta: [{ title: "Space Owner Dashboard — PinMyAds" }],
  }),
  component: OwnerDashboard,
});

const assets = [
  { id: 1, name: "Marine Drive Billboard", type: "Billboard", location: "Mumbai", status: "approved" as const, bookings: 3, earnings: "₹4,50,000" },
  { id: 2, name: "MG Road Hoarding", type: "Hoarding", location: "Bengaluru", status: "approved" as const, bookings: 5, earnings: "₹7,20,000" },
  { id: 3, name: "Connaught Place Digital Screen", type: "Digital", location: "Delhi", status: "pending" as const, bookings: 0, earnings: "—" },
  { id: 4, name: "Jubilee Hills Bus Shelter", type: "Bus Shelter", location: "Hyderabad", status: "rejected" as const, bookings: 0, earnings: "—" },
];

function statusToVariant(s: string) {
  if (s === "approved") return "success" as const;
  if (s === "pending") return "warning" as const;
  return "error" as const;
}

const childRoutes = [
  "/dashboard/owner/add-asset",
  "/dashboard/owner/bookings",
  "/dashboard/owner/poe",
  "/dashboard/owner/payouts",
  "/dashboard/owner/ratings",
] as const;

function OwnerDashboard() {
  const matchAddAsset = useMatch({ from: "/dashboard/owner/add-asset", shouldThrow: false });
  const matchBookings = useMatch({ from: "/dashboard/owner/bookings", shouldThrow: false });
  const matchPoe = useMatch({ from: "/dashboard/owner/poe", shouldThrow: false });
  const matchPayouts = useMatch({ from: "/dashboard/owner/payouts", shouldThrow: false });
  const matchRatings = useMatch({ from: "/dashboard/owner/ratings", shouldThrow: false });

  const isChildRoute = matchAddAsset || matchBookings || matchPoe || matchPayouts || matchRatings;

  const navItems: Array<{ to: string; label: string; icon: typeof Building2; exact?: boolean }> = [
    { to: "/dashboard/owner", label: "Assets", icon: Building2, exact: true },
    { to: "/dashboard/owner/bookings", label: "Bookings", icon: ClipboardList },
    { to: "/dashboard/owner/poe", label: "PoE", icon: Camera },
    { to: "/dashboard/owner/payouts", label: "Payouts", icon: Wallet },
    { to: "/dashboard/owner/ratings", label: "Ratings", icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold font-[var(--font-heading)] text-foreground">PinMyAds</span>
            <StatusBadge status="success" className="ml-2">Space Owner</StatusBadge>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/">
              <LogOut className="w-4 h-4 mr-1" /> Logout
            </Link>
          </Button>
        </div>
        {/* Sub-navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 -mb-px overflow-x-auto">
            {navItems.map((item) => {
              const isActive = item.exact
                ? !isChildRoute
                : (item.to === "/dashboard/owner/bookings" && matchBookings) ||
                  (item.to === "/dashboard/owner/poe" && matchPoe) ||
                  (item.to === "/dashboard/owner/payouts" && matchPayouts) ||
                  (item.to === "/dashboard/owner/ratings" && matchRatings);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {isChildRoute ? (
        <Outlet />
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">My Assets</h1>
              <p className="text-muted-foreground mt-1">Manage your advertising spaces and track earnings.</p>
            </div>
            <Button size="lg" asChild>
              <Link to="/dashboard/owner/add-asset">
                <Plus className="w-4 h-4 mr-1" /> Add Asset
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatCard title="Total Assets" value={12} icon={Building2} />
            <StatCard title="Active Bookings" value={8} icon={CalendarCheck} trend={{ value: "3 new this week", positive: true }} />
            <StatCard title="Total Earnings" value="₹24.5L" icon={IndianRupee} trend={{ value: "15% this month", positive: true }} />
            <StatCard title="Pending Payouts" value="₹3.2L" icon={IndianRupee} />
          </div>

          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">My Listings</h2>
              <Button variant="ghost" size="sm">View All <ArrowRight className="w-4 h-4 ml-1" /></Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Asset</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Type</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Location</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Bookings</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Earnings</th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((a) => (
                    <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 font-medium text-foreground text-sm">{a.name}</td>
                      <td className="px-6 py-4 text-muted-foreground text-sm">{a.type}</td>
                      <td className="px-6 py-4 text-muted-foreground text-sm">{a.location}</td>
                      <td className="px-6 py-4 text-foreground text-sm">{a.bookings}</td>
                      <td className="px-6 py-4 text-foreground text-sm font-medium">{a.earnings}</td>
                      <td className="px-6 py-4">
                        <StatusBadge status={statusToVariant(a.status)}>{a.status}</StatusBadge>
                      </td>
                      <td className="px-6 py-4">
                        <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
