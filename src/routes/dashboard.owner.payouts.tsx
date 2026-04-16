import { createFileRoute } from "@tanstack/react-router";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IndianRupee, Wallet, TrendingUp, Clock } from "lucide-react";

export const Route = createFileRoute("/dashboard/owner/payouts")({
  head: () => ({
    meta: [{ title: "Payouts — PinMyAds" }],
  }),
  component: PayoutsScreen,
});

const transactions = [
  { id: "TXN-001", booking: "BK-003", amount: "₹1,80,000", date: "5 Dec 2025", status: "paid" as const },
  { id: "TXN-002", booking: "BK-002", amount: "₹1,20,000", date: "20 Apr 2026", status: "paid" as const },
  { id: "TXN-003", booking: "BK-002", amount: "₹1,20,000", date: "20 May 2026", status: "pending" as const },
  { id: "TXN-004", booking: "BK-001", amount: "₹75,000", date: "1 Jun 2026", status: "scheduled" as const },
];

function PayoutsScreen() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground mb-2">Payouts</h1>
      <p className="text-muted-foreground mb-8">Track your earnings, payment status, and transaction history.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Earned" value="₹24.5L" icon={IndianRupee} trend={{ value: "15% this month", positive: true }} />
        <StatCard title="Paid Out" value="₹21.3L" icon={Wallet} />
        <StatCard title="Pending Payout" value="₹3.2L" icon={Clock} />
        <StatCard title="Avg. Monthly" value="₹2.04L" icon={TrendingUp} trend={{ value: "Steady", positive: true }} />
      </div>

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

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Transaction ID</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Booking</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Amount</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground text-sm">{t.id}</td>
                    <td className="px-4 py-3 text-muted-foreground text-sm">{t.booking}</td>
                    <td className="px-4 py-3 text-foreground text-sm font-medium">{t.amount}</td>
                    <td className="px-4 py-3 text-muted-foreground text-sm">{t.date}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={t.status === "paid" ? "success" : t.status === "pending" ? "warning" : "info"}>
                        {t.status}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
