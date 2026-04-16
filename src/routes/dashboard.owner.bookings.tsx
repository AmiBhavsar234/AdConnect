import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Eye, Check, X, Calendar, Clock, MapPin, Building2 } from "lucide-react";

export const Route = createFileRoute("/dashboard/owner/bookings")({
  head: () => ({
    meta: [{ title: "Booking Management — PinMyAds" }],
  }),
  component: BookingManagement,
});

type BookingStatus = "pending" | "confirmed" | "completed" | "rejected";

const bookings = [
  { id: "BK-001", campaign: "Summer Sale — Coca-Cola", asset: "Marine Drive Billboard", dates: "1 May – 30 Jun 2026", status: "pending" as BookingStatus, amount: "₹1,50,000" },
  { id: "BK-002", campaign: "App Launch — Swiggy", asset: "MG Road Hoarding", dates: "15 Apr – 15 May 2026", status: "confirmed" as BookingStatus, amount: "₹2,40,000" },
  { id: "BK-003", campaign: "Diwali Promo — Amazon", asset: "Marine Drive Billboard", dates: "10 Oct – 10 Nov 2025", status: "completed" as BookingStatus, amount: "₹1,80,000" },
  { id: "BK-004", campaign: "New Year — Flipkart", asset: "Connaught Place Digital Screen", dates: "20 Dec – 5 Jan 2026", status: "rejected" as BookingStatus, amount: "₹90,000" },
];

function statusToVariant(s: BookingStatus) {
  if (s === "confirmed") return "success" as const;
  if (s === "pending") return "warning" as const;
  if (s === "completed") return "info" as const;
  return "error" as const;
}

function BookingManagement() {
  const navigate = useNavigate();
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const selected = bookings.find((b) => b.id === selectedBooking);

  if (selected) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" size="sm" className="mb-6" onClick={() => setSelectedBooking(null)}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Bookings
        </Button>

        <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground mb-6">Booking Details</h1>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{selected.id}</span>
              <StatusBadge status={statusToVariant(selected.status)}>{selected.status}</StatusBadge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Campaign</p>
                  <p className="font-medium text-foreground">{selected.campaign}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Asset</p>
                  <p className="font-medium text-foreground">{selected.asset}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="font-medium text-foreground">{selected.dates}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Amount</p>
                  <p className="font-medium text-foreground">{selected.amount}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
              {[
                { label: "Booking Request Received", date: "10 Apr 2026, 10:30 AM", done: true },
                { label: "Owner Reviewed", date: "11 Apr 2026, 2:15 PM", done: true },
                { label: selected.status === "rejected" ? "Booking Rejected" : "Booking Confirmed", date: selected.status === "pending" ? "Pending" : "12 Apr 2026, 9:00 AM", done: selected.status !== "pending" },
                { label: "Campaign Live", date: selected.status === "completed" ? "1 May 2026" : "Upcoming", done: selected.status === "completed" },
                { label: "PoE Submitted", date: selected.status === "completed" ? "30 Jun 2026" : "—", done: selected.status === "completed" },
              ].map((step, i) => (
                <div key={i} className="relative flex items-start gap-3">
                  <div className={`absolute -left-6 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center ${step.done ? "bg-primary border-primary" : "bg-background border-border"}`}>
                    {step.done && <Check className="w-3 h-3 text-primary-foreground" />}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{step.label}</p>
                    <p className="text-xs text-muted-foreground">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {selected.status === "pending" && (
          <div className="flex gap-3 mt-6">
            <Button variant="success" onClick={() => setSelectedBooking(null)}>
              <Check className="w-4 h-4 mr-1" /> Accept
            </Button>
            <Button variant="destructive" onClick={() => setSelectedBooking(null)}>
              <X className="w-4 h-4 mr-1" /> Reject
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Booking Requests</h1>
          <p className="text-muted-foreground mt-1">Review and manage booking requests for your assets.</p>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">ID</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Campaign</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Asset</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Dates</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Amount</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground text-sm">{b.id}</td>
                  <td className="px-6 py-4 text-foreground text-sm">{b.campaign}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{b.asset}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{b.dates}</td>
                  <td className="px-6 py-4 text-foreground text-sm font-medium">{b.amount}</td>
                  <td className="px-6 py-4"><StatusBadge status={statusToVariant(b.status)}>{b.status}</StatusBadge></td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm" onClick={() => setSelectedBooking(b.id)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
