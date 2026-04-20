import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  MapPin,
  LogOut,
  Lock,
  Wallet,
  Receipt,
  ShieldCheck,
  ArrowDownToLine,
  ArrowUpFromLine,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Building2,
  IndianRupee,
  Eye,
  PauseCircle,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/admin/escrow")({
  head: () => ({
    meta: [{ title: "Escrow Management — PinMyAds Admin" }],
  }),
  component: AdminEscrowPage,
});

type LedgerStage =
  | "received"
  | "held"
  | "release_pending"
  | "released"
  | "fee_retained"
  | "execution_paid"
  | "disputed";

interface LedgerEntry {
  id: string;
  bookingId: string;
  advertiser: string;
  partner: string;
  inventoryType: "Partner-Owned" | "Infrastructure-Enabled" | "PinMyAds DOOH";
  total: number; // T
  ownerPayout: number; // O
  executionCost: number; // E
  platformFee: number; // F
  stage: LedgerStage;
  receivedOn: string;
  releaseOn?: string;
  approvalDeadline?: string;
}

const ledger: LedgerEntry[] = [
  {
    id: "ESC-2041",
    bookingId: "BK-2041",
    advertiser: "Acme Corp",
    partner: "Metro Ads Pvt Ltd",
    inventoryType: "Partner-Owned",
    total: 295000,
    ownerPayout: 175000,
    executionCost: 35000,
    platformFee: 40000,
    stage: "received",
    receivedOn: "Apr 18, 2026",
  },
  {
    id: "ESC-2034",
    bookingId: "BK-2034",
    advertiser: "TechStart Inc",
    partner: "Hyderabad Outdoor Co",
    inventoryType: "Infrastructure-Enabled",
    total: 112100,
    ownerPayout: 66500,
    executionCost: 13300,
    platformFee: 15200,
    stage: "held",
    receivedOn: "Mar 25, 2026",
    approvalDeadline: "May 2, 2026",
  },
  {
    id: "ESC-2031",
    bookingId: "BK-2031",
    advertiser: "Drive Motors",
    partner: "Highway Hoardings Ltd",
    inventoryType: "Partner-Owned",
    total: 177000,
    ownerPayout: 105000,
    executionCost: 21000,
    platformFee: 24000,
    stage: "release_pending",
    receivedOn: "Mar 8, 2026",
    releaseOn: "Apr 22, 2026",
    approvalDeadline: "Apr 22, 2026 · 6:00 PM",
  },
  {
    id: "ESC-2025",
    bookingId: "BK-2025",
    advertiser: "RetailHub",
    partner: "Mall Media India",
    inventoryType: "Infrastructure-Enabled",
    total: 188800,
    ownerPayout: 84000,
    executionCost: 18800,
    platformFee: 56000,
    stage: "disputed",
    receivedOn: "Mar 1, 2026",
    approvalDeadline: "Apr 18, 2026",
  },
  {
    id: "ESC-2028",
    bookingId: "BK-2028",
    advertiser: "Drive Motors",
    partner: "Delhi Outdoors",
    inventoryType: "Partner-Owned",
    total: 212400,
    ownerPayout: 126000,
    executionCost: 25200,
    platformFee: 28800,
    stage: "released",
    receivedOn: "Jan 30, 2026",
    releaseOn: "Mar 5, 2026",
  },
  {
    id: "ESC-2018",
    bookingId: "BK-2018",
    advertiser: "FoodMate",
    partner: "PinMyAds DOOH",
    inventoryType: "PinMyAds DOOH",
    total: 95000,
    ownerPayout: 0,
    executionCost: 18000,
    platformFee: 77000,
    stage: "fee_retained",
    receivedOn: "Feb 15, 2026",
    releaseOn: "Mar 20, 2026",
  },
];

function stageBadge(s: LedgerStage) {
  switch (s) {
    case "received":
      return { variant: "info" as const, label: "Received" };
    case "held":
      return { variant: "info" as const, label: "Held in Escrow" };
    case "release_pending":
      return { variant: "warning" as const, label: "Release Pending" };
    case "released":
      return { variant: "success" as const, label: "Released" };
    case "fee_retained":
      return { variant: "success" as const, label: "Fee Retained" };
    case "execution_paid":
      return { variant: "success" as const, label: "Execution Paid" };
    case "disputed":
      return { variant: "error" as const, label: "Disputed" };
  }
}

function formatINR(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

function AdminEscrowPage() {
  const [filter, setFilter] = useState<LedgerStage | "all">("all");

  const totalReceived = ledger.reduce((s, e) => s + e.total, 0);
  const totalHeld = ledger
    .filter((e) => ["received", "held", "release_pending", "disputed"].includes(e.stage))
    .reduce((s, e) => s + e.total, 0);
  const totalReleased = ledger
    .filter((e) => e.stage === "released")
    .reduce((s, e) => s + e.ownerPayout, 0);
  const feeRetained = ledger
    .filter((e) => ["released", "fee_retained"].includes(e.stage))
    .reduce((s, e) => s + e.platformFee, 0);
  const disputed = ledger.filter((e) => e.stage === "disputed").length;

  const filtered = filter === "all" ? ledger : ledger.filter((e) => e.stage === filter);

  const handleRelease = (id: string) => {
    toast.success("Manual release triggered", {
      description: `${id}: Owner payout initiated, fee retained.`,
    });
  };

  const handleHold = (id: string) => {
    toast.info("Release on hold", { description: `${id} flagged for review.` });
  };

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
              <Link to="/dashboard/admin">Overview</Link>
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
        <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Escrow Management</h1>
            <p className="text-muted-foreground mt-1">
              Monitor escrow balance, release partner payouts, and reconcile platform fees.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Receipt className="w-4 h-4 mr-1" /> Export Ledger
            </Button>
            <Button>
              <ShieldCheck className="w-4 h-4 mr-1" /> Reconcile
            </Button>
          </div>
        </div>

        {/* Escrow account summary */}
        <Card className="mb-8 border-primary/30">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Building2 className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1 min-w-[200px]">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">PinMyAds Escrow Trust Account</p>
                <p className="text-lg font-semibold text-foreground">HDFC Bank · A/C 50200012345678 · IFSC HDFC0000123</p>
                <p className="text-xs text-muted-foreground mt-0.5">Trustee: Vistra ITCL · Audited monthly</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Current Escrow Balance</p>
                <p className="text-3xl font-bold font-[var(--font-heading)] text-primary">{formatINR(totalHeld)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Inflows (MTD)" value={formatINR(totalReceived)} icon={ArrowDownToLine} subtitle={`${ledger.length} transactions`} />
          <StatCard title="Held in Escrow" value={formatINR(totalHeld)} icon={Lock} />
          <StatCard title="Partner Payouts" value={formatINR(totalReleased)} icon={ArrowUpFromLine} subtitle="Released this period" />
          <StatCard title="Platform Fee (F)" value={formatINR(feeRetained)} icon={IndianRupee} trend={{ value: "Retained", positive: true }} />
        </div>

        {disputed > 0 && (
          <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-4 mb-8 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-semibold text-foreground">{disputed} disputed transaction{disputed === 1 ? "" : "s"} require attention</p>
              <p className="text-muted-foreground mt-0.5">Releases are paused. Resolve via the dispute workflow before continuing.</p>
            </div>
            <Button size="sm" variant="outline" className="ml-auto" onClick={() => setFilter("disputed")}>
              View
            </Button>
          </div>
        )}

        <Tabs defaultValue="ledger" className="space-y-6">
          <TabsList>
            <TabsTrigger value="ledger">Escrow Ledger</TabsTrigger>
            <TabsTrigger value="releases">Pending Releases</TabsTrigger>
            <TabsTrigger value="fees">Fee Reconciliation</TabsTrigger>
          </TabsList>

          {/* Ledger */}
          <TabsContent value="ledger">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-2">
                <CardTitle>Transaction Ledger</CardTitle>
                <div className="flex gap-1 flex-wrap">
                  {(["all", "received", "held", "release_pending", "released", "disputed"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                        filter === f
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {f === "all" ? "All" : f.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left px-3 py-3 text-xs font-medium text-muted-foreground uppercase">Escrow ID</th>
                        <th className="text-left px-3 py-3 text-xs font-medium text-muted-foreground uppercase">Advertiser → Partner</th>
                        <th className="text-left px-3 py-3 text-xs font-medium text-muted-foreground uppercase">Inventory</th>
                        <th className="text-right px-3 py-3 text-xs font-medium text-muted-foreground uppercase">T</th>
                        <th className="text-right px-3 py-3 text-xs font-medium text-muted-foreground uppercase">O</th>
                        <th className="text-right px-3 py-3 text-xs font-medium text-muted-foreground uppercase">E</th>
                        <th className="text-right px-3 py-3 text-xs font-medium text-muted-foreground uppercase">F</th>
                        <th className="text-left px-3 py-3 text-xs font-medium text-muted-foreground uppercase">Stage</th>
                        <th className="text-right px-3 py-3 text-xs font-medium text-muted-foreground uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((e) => {
                        const b = stageBadge(e.stage);
                        return (
                          <tr key={e.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                            <td className="px-3 py-3">
                              <p className="font-mono text-xs text-foreground">{e.id}</p>
                              <p className="font-mono text-[10px] text-muted-foreground">{e.bookingId}</p>
                            </td>
                            <td className="px-3 py-3">
                              <p className="text-foreground font-medium">{e.advertiser}</p>
                              <p className="text-xs text-muted-foreground">→ {e.partner}</p>
                            </td>
                            <td className="px-3 py-3 text-xs text-muted-foreground">{e.inventoryType}</td>
                            <td className="px-3 py-3 text-right font-medium text-foreground">{formatINR(e.total)}</td>
                            <td className="px-3 py-3 text-right text-muted-foreground">{formatINR(e.ownerPayout)}</td>
                            <td className="px-3 py-3 text-right text-muted-foreground">{formatINR(e.executionCost)}</td>
                            <td className="px-3 py-3 text-right text-muted-foreground">{formatINR(e.platformFee)}</td>
                            <td className="px-3 py-3">
                              <StatusBadge status={b.variant}>{b.label}</StatusBadge>
                              {e.approvalDeadline && (
                                <p className="text-[10px] text-muted-foreground mt-1 inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {e.approvalDeadline}
                                </p>
                              )}
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex justify-end gap-1">
                                {e.stage === "release_pending" && (
                                  <Button size="sm" onClick={() => handleRelease(e.id)}>
                                    Release
                                  </Button>
                                )}
                                {(e.stage === "held" || e.stage === "received") && (
                                  <Button size="sm" variant="outline" onClick={() => handleHold(e.id)}>
                                    <PauseCircle className="w-3.5 h-3.5" />
                                  </Button>
                                )}
                                <Button size="sm" variant="ghost">
                                  <Eye className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pending releases */}
          <TabsContent value="releases">
            <Card>
              <CardHeader>
                <CardTitle>Releases Awaiting Action</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ledger
                  .filter((e) => e.stage === "release_pending" || e.stage === "held")
                  .map((e) => (
                    <div key={e.id} className="border border-border rounded-xl p-4 flex items-start gap-4 flex-wrap">
                      <div className="flex-1 min-w-[200px]">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-muted-foreground">{e.id}</span>
                          <StatusBadge status={stageBadge(e.stage).variant}>{stageBadge(e.stage).label}</StatusBadge>
                        </div>
                        <p className="font-medium text-foreground">{e.advertiser} → {e.partner}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Owner payout (O): {formatINR(e.ownerPayout)} · Execution (E): {formatINR(e.executionCost)} · Fee (F): {formatINR(e.platformFee)}
                        </p>
                        {e.approvalDeadline && (
                          <p className="text-xs text-warning mt-1 inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> Auto-approves {e.approvalDeadline}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" onClick={() => handleHold(e.id)}>
                          <PauseCircle className="w-4 h-4 mr-1" /> Hold
                        </Button>
                        <Button onClick={() => handleRelease(e.id)}>
                          <CheckCircle2 className="w-4 h-4 mr-1" /> Release Now
                        </Button>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fee reconciliation */}
          <TabsContent value="fees">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Platform Fee (F)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">{formatINR(feeRetained)}</p>
                  <p className="text-xs text-muted-foreground mt-1">Retained from {ledger.filter((e) => ["released", "fee_retained"].includes(e.stage)).length} settled bookings</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Execution Costs (E)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">
                    {formatINR(ledger.reduce((s, e) => s + e.executionCost, 0))}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Paid to execution vendors</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Partner Payouts (O)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">{formatINR(totalReleased)}</p>
                  <p className="text-xs text-muted-foreground mt-1">Released to supply partners</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Revenue by Inventory Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(["Partner-Owned", "Infrastructure-Enabled", "PinMyAds DOOH"] as const).map((type) => {
                    const items = ledger.filter((e) => e.inventoryType === type);
                    const total = items.reduce((s, e) => s + e.total, 0);
                    const fee = items.reduce((s, e) => s + e.platformFee, 0);
                    return (
                      <div key={type} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                        <div>
                          <p className="font-medium text-foreground">{type}</p>
                          <p className="text-xs text-muted-foreground">{items.length} bookings · GMV {formatINR(total)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Fee retained</p>
                          <p className="font-semibold text-foreground">{formatINR(fee)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
