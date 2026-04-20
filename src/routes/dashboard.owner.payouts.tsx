import { createFileRoute } from "@tanstack/react-router";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  IndianRupee,
  Wallet,
  TrendingUp,
  Clock,
  Lock,
  CheckCircle2,
  Camera,
  ShieldCheck,
  Info,
  Download,
  Building2,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/owner/payouts")({
  head: () => ({
    meta: [{ title: "Payouts & Escrow — PinMyAds" }],
  }),
  component: PayoutsScreen,
});

type EscrowStage = "in_escrow" | "awaiting_proof" | "proof_review" | "released" | "scheduled";

interface EscrowBooking {
  id: string;
  bookingId: string;
  campaign: string;
  advertiser: string;
  inventoryType: "Partner-Owned" | "Infrastructure-Enabled" | "PinMyAds DOOH";
  ownerPayout: number; // O — what owner receives
  tdsDeducted: number;
  netPayout: number;
  stage: EscrowStage;
  expectedDate: string;
  approvalDeadline?: string;
}

const escrowBookings: EscrowBooking[] = [
  {
    id: "ESC-501",
    bookingId: "BK-2034",
    campaign: "Hyderabad Bus Shelter Ads",
    advertiser: "Acme Corp",
    inventoryType: "Partner-Owned",
    ownerPayout: 66500,
    tdsDeducted: 665,
    netPayout: 65835,
    stage: "in_escrow",
    expectedDate: "May 5, 2026",
  },
  {
    id: "ESC-502",
    bookingId: "BK-2031",
    campaign: "Pune Highway Hoarding",
    advertiser: "TechStart Inc",
    inventoryType: "Partner-Owned",
    ownerPayout: 105000,
    tdsDeducted: 1050,
    netPayout: 103950,
    stage: "proof_review",
    expectedDate: "Apr 24, 2026",
    approvalDeadline: "Apr 22, 2026 · 6:00 PM",
  },
  {
    id: "ESC-503",
    bookingId: "BK-2025",
    campaign: "Kolkata Mall Digital",
    advertiser: "RetailHub",
    inventoryType: "Infrastructure-Enabled",
    ownerPayout: 84000, // post revenue-share
    tdsDeducted: 840,
    netPayout: 83160,
    stage: "awaiting_proof",
    expectedDate: "Apr 30, 2026",
  },
  {
    id: "ESC-504",
    bookingId: "BK-2028",
    campaign: "Delhi Highway Hoarding",
    advertiser: "Drive Motors",
    inventoryType: "Partner-Owned",
    ownerPayout: 126000,
    tdsDeducted: 1260,
    netPayout: 124740,
    stage: "released",
    expectedDate: "Mar 5, 2026",
  },
];

const transactions = [
  { id: "TXN-001", booking: "BK-003", amount: "₹1,80,000", tds: "₹1,800", net: "₹1,78,200", date: "5 Dec 2025", status: "released" as const, utr: "HDFC2509051234" },
  { id: "TXN-002", booking: "BK-002", amount: "₹1,20,000", tds: "₹1,200", net: "₹1,18,800", date: "20 Apr 2026", status: "released" as const, utr: "HDFC2604201827" },
  { id: "TXN-003", booking: "BK-002", amount: "₹1,20,000", tds: "₹1,200", net: "₹1,18,800", date: "20 May 2026", status: "scheduled" as const, utr: "—" },
  { id: "TXN-004", booking: "BK-001", amount: "₹75,000", tds: "₹750", net: "₹74,250", date: "1 Jun 2026", status: "scheduled" as const, utr: "—" },
];

function stageBadge(s: EscrowStage) {
  switch (s) {
    case "released":
      return { variant: "success" as const, label: "Released" };
    case "proof_review":
      return { variant: "warning" as const, label: "Proof in Review" };
    case "awaiting_proof":
      return { variant: "info" as const, label: "Awaiting Proof" };
    case "scheduled":
      return { variant: "neutral" as const, label: "Scheduled" };
    default:
      return { variant: "info" as const, label: "Held in Escrow" };
  }
}

const stages: Array<{ key: EscrowStage; label: string; icon: typeof Lock }> = [
  { key: "in_escrow", label: "In Escrow", icon: Lock },
  { key: "awaiting_proof", label: "Campaign Live", icon: Camera },
  { key: "proof_review", label: "Proof Review", icon: ShieldCheck },
  { key: "released", label: "Payout Released", icon: CheckCircle2 },
];

function PayoutsScreen() {
  const inEscrow = escrowBookings
    .filter((b) => ["in_escrow", "awaiting_proof", "proof_review"].includes(b.stage))
    .reduce((sum, b) => sum + b.netPayout, 0);

  const released = escrowBookings
    .filter((b) => b.stage === "released")
    .reduce((sum, b) => sum + b.netPayout, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground mb-2">Payouts & Escrow</h1>
      <p className="text-muted-foreground mb-8">
        Earnings flow from PinMyAds escrow to your bank once the advertiser approves proof of execution (or after 48-hour auto-approval).
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Earned" value="₹24.5L" icon={IndianRupee} trend={{ value: "15% this month", positive: true }} />
        <StatCard title="Released to Bank" value="₹21.3L" icon={Wallet} subtitle={`Lifetime: ${released.toLocaleString("en-IN")} pending sum`} />
        <StatCard title="Held in Escrow" value={`₹${(inEscrow / 100000).toFixed(2)}L`} icon={Lock} subtitle="Awaiting proof approval" />
        <StatCard title="Avg. Monthly" value="₹2.04L" icon={TrendingUp} trend={{ value: "Steady", positive: true }} />
      </div>

      {/* Escrow info banner */}
      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-8 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-semibold text-foreground">How your payout is calculated</p>
          <p className="text-muted-foreground mt-1">
            For <span className="font-medium text-foreground">Partner-Owned</span> inventory, you receive O directly. For <span className="font-medium text-foreground">Infrastructure-Enabled</span> inventory, O is split per the revenue-share agreement. TDS is deducted as per applicable rates and a TDS certificate is issued quarterly.
          </p>
        </div>
      </div>

      {/* Active Escrow Pipeline */}
      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Active Escrow Pipeline</CardTitle>
          <span className="text-xs text-muted-foreground">{escrowBookings.filter((b) => b.stage !== "released").length} bookings in flight</span>
        </CardHeader>
        <CardContent className="space-y-4">
          {escrowBookings
            .filter((b) => b.stage !== "released")
            .map((b) => {
              const badge = stageBadge(b.stage);
              const idx = stages.findIndex((s) => s.key === b.stage);
              return (
                <div key={b.id} className="border border-border rounded-xl p-4 hover:bg-muted/20 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-muted-foreground">{b.id} · {b.bookingId}</span>
                        <StatusBadge status={badge.variant}>{badge.label}</StatusBadge>
                        <span className="text-xs text-muted-foreground">· {b.inventoryType}</span>
                      </div>
                      <p className="font-semibold text-foreground">{b.campaign}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">Advertiser: {b.advertiser}</p>

                      {/* Stage progress */}
                      <div className="mt-3 flex items-center gap-2">
                        {stages.map((s, i) => (
                          <div key={s.key} className="flex items-center gap-2 flex-1">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold ${
                                i <= idx ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {i + 1}
                            </div>
                            {i < stages.length - 1 && (
                              <div className={`flex-1 h-0.5 ${i < idx ? "bg-primary" : "bg-muted"}`} />
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-1 text-[11px] text-muted-foreground">
                        {stages.map((s) => (
                          <span key={s.key}>{s.label}</span>
                        ))}
                      </div>

                      {b.approvalDeadline && b.stage === "proof_review" && (
                        <div className="flex items-center gap-1.5 mt-3 text-xs text-warning">
                          <Clock className="w-3.5 h-3.5" /> Auto-approves on {b.approvalDeadline}
                        </div>
                      )}
                    </div>

                    <div className="text-right lg:min-w-[180px]">
                      <p className="text-xs text-muted-foreground">Net payout (O − TDS)</p>
                      <p className="text-xl font-bold font-[var(--font-heading)] text-foreground">
                        ₹{b.netPayout.toLocaleString("en-IN")}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        O ₹{b.ownerPayout.toLocaleString("en-IN")} · TDS ₹{b.tdsDeducted.toLocaleString("en-IN")}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">Expected: {b.expectedDate}</p>
                    </div>
                  </div>
                </div>
              );
            })}
        </CardContent>
      </Card>

      {/* Earnings Summary */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Earnings Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: "This Month", value: "₹2,40,000" },
              { label: "Last Month", value: "₹1,95,000" },
              { label: "This Quarter", value: "₹6,15,000" },
              { label: "This Year", value: "₹18,60,000" },
            ].map((item) => (
              <div key={item.label} className="text-center p-4 bg-muted/30 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                <p className="text-lg font-bold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bank account */}
      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Settlement Account</CardTitle>
          <Button variant="outline" size="sm">Update</Button>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">HDFC Bank · ••••4521</p>
              <p className="text-xs text-muted-foreground">Beneficiary: Rajesh Patel · IFSC: HDFC0001234</p>
            </div>
            <StatusBadge status="success" className="ml-auto">Verified</StatusBadge>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Transaction History</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" /> Export
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Txn ID</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Booking</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Gross (O)</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">TDS</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Net</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">UTR</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground text-sm">{t.id}</td>
                    <td className="px-4 py-3 text-muted-foreground text-sm">{t.booking}</td>
                    <td className="px-4 py-3 text-foreground text-sm">{t.amount}</td>
                    <td className="px-4 py-3 text-muted-foreground text-sm">{t.tds}</td>
                    <td className="px-4 py-3 text-foreground text-sm font-medium">{t.net}</td>
                    <td className="px-4 py-3 text-muted-foreground text-sm">{t.date}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs font-mono">{t.utr}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={t.status === "released" ? "success" : "info"}>
                        {t.status}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
            <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
            UTR is generated when funds are released from escrow to your bank account. Allow 1-2 working days for credit.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
