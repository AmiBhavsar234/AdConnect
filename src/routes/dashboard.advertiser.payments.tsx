import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { StatCard } from "@/components/StatCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import {
  CreditCard,
  Wallet,
  Building2,
  Smartphone,
  CheckCircle2,
  Clock,
  IndianRupee,
  Receipt,
  ShieldCheck,
  Calendar,
  MapPin,
  Lock,
  Camera,
  Send,
  Info,
  Banknote,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/advertiser/payments")({
  head: () => ({
    meta: [{ title: "Payments — PinMyAds" }],
  }),
  component: PaymentsPage,
});

// Escrow-aware booking statuses
type BookingStatus =
  | "payment_pending"
  | "in_escrow"
  | "awaiting_proof"
  | "proof_review"
  | "released";

interface Booking {
  id: string;
  campaign: string;
  location: string;
  duration: string;
  // T = O + E + F
  ownerPayout: number; // O — Supply partner
  executionCost: number; // E — Execution vendor
  platformFee: number; // F — PinMyAds
  gst: number;
  status: BookingStatus;
  invoiceNo: string;
  dueDate: string;
  approvalDeadline?: string; // 48-hour auto-approval window
}

const initialBookings: Booking[] = [
  {
    id: "BK-2041",
    campaign: "Mumbai Metro Billboard Campaign",
    location: "Andheri West, Mumbai",
    duration: "Mar 15 – Apr 15, 2026",
    ownerPayout: 175000,
    executionCost: 35000,
    platformFee: 40000,
    gst: 45000,
    status: "payment_pending",
    invoiceNo: "INV-PMA-2041",
    dueDate: "Apr 25, 2026",
  },
  {
    id: "BK-2039",
    campaign: "Bangalore Tech Park Digital",
    location: "Whitefield, Bengaluru",
    duration: "Apr 20 – May 20, 2026",
    ownerPayout: 224000,
    executionCost: 44800,
    platformFee: 51200,
    gst: 57600,
    status: "payment_pending",
    invoiceNo: "INV-PMA-2039",
    dueDate: "Apr 28, 2026",
  },
  {
    id: "BK-2034",
    campaign: "Hyderabad Bus Shelter Ads",
    location: "Hitech City, Hyderabad",
    duration: "Apr 1 – Apr 30, 2026",
    ownerPayout: 66500,
    executionCost: 13300,
    platformFee: 15200,
    gst: 17100,
    status: "in_escrow",
    invoiceNo: "INV-PMA-2034",
    dueDate: "Mar 28, 2026",
  },
  {
    id: "BK-2031",
    campaign: "Pune Highway Hoarding",
    location: "Mumbai-Pune Expressway",
    duration: "Mar 10 – Apr 10, 2026",
    ownerPayout: 105000,
    executionCost: 21000,
    platformFee: 24000,
    gst: 27000,
    status: "proof_review",
    invoiceNo: "INV-PMA-2031",
    dueDate: "Mar 5, 2026",
    approvalDeadline: "Apr 22, 2026 · 6:00 PM",
  },
  {
    id: "BK-2028",
    campaign: "Delhi Highway Hoarding",
    location: "NH-48, Gurugram",
    duration: "Feb 1 – Mar 1, 2026",
    ownerPayout: 126000,
    executionCost: 25200,
    platformFee: 28800,
    gst: 32400,
    status: "released",
    invoiceNo: "INV-PMA-2028",
    dueDate: "Jan 28, 2026",
  },
];

const paymentMethods = [
  { id: "upi", label: "UPI", description: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", description: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", description: "All major Indian banks", icon: Building2 },
  { id: "neft", label: "NEFT / RTGS", description: "Direct bank transfer", icon: Banknote },
  { id: "wallet", label: "Wallet", description: "Paytm, Mobikwik, Amazon Pay", icon: Wallet },
];

function statusToBadge(status: BookingStatus) {
  switch (status) {
    case "released":
      return { variant: "success" as const, label: "Payout Released" };
    case "proof_review":
      return { variant: "warning" as const, label: "Proof Awaiting Approval" };
    case "awaiting_proof":
      return { variant: "info" as const, label: "Awaiting Proof" };
    case "in_escrow":
      return { variant: "info" as const, label: "Confirmed · In Escrow" };
    default:
      return { variant: "warning" as const, label: "Payment Pending" };
  }
}

function formatINR(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

const escrowSteps = [
  { key: "payment_pending", label: "Payment", icon: IndianRupee, desc: "Advertiser pays T = O + E + F" },
  { key: "in_escrow", label: "Escrow Hold", icon: Lock, desc: "Funds secured by PinMyAds" },
  { key: "awaiting_proof", label: "Campaign Live", icon: Send, desc: "Execution in progress" },
  { key: "proof_review", label: "Proof Review", icon: Camera, desc: "48-hour approval window" },
  { key: "released", label: "Release", icon: CheckCircle2, desc: "Partner payout + platform fee" },
] as const;

function stepIndex(status: BookingStatus) {
  return escrowSteps.findIndex((s) => s.key === status);
}

function PaymentsPage() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [method, setMethod] = useState<string>("upi");
  const [processing, setProcessing] = useState(false);

  const total = (b: Booking) => b.ownerPayout + b.executionCost + b.platformFee + b.gst;

  const pendingTotal = bookings
    .filter((b) => b.status === "payment_pending")
    .reduce((sum, b) => sum + total(b), 0);

  const escrowTotal = bookings
    .filter((b) => ["in_escrow", "awaiting_proof", "proof_review"].includes(b.status))
    .reduce((sum, b) => sum + total(b), 0);

  const releasedTotal = bookings
    .filter((b) => b.status === "released")
    .reduce((sum, b) => sum + total(b), 0);

  const pendingCount = bookings.filter((b) => b.status === "payment_pending").length;
  const escrowCount = bookings.filter((b) =>
    ["in_escrow", "awaiting_proof", "proof_review"].includes(b.status),
  ).length;

  const handlePay = () => {
    if (!selected) return;
    setProcessing(true);
    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) => (b.id === selected.id ? { ...b, status: "in_escrow" as BookingStatus } : b)),
      );
      setProcessing(false);
      setSelected(null);
      toast.success("Payment received in escrow", {
        description: `${selected.invoiceNo} confirmed. Funds held until proof approval.`,
      });
    }, 1500);
  };

  const handleApproveProof = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "released" as BookingStatus } : b)),
    );
    toast.success("Proof approved", {
      description: "Escrow released — partner payout initiated, platform fee retained.",
    });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Payments & Escrow</h1>
        <p className="text-muted-foreground mt-1">
          Funds are held in PinMyAds escrow until proof of execution is approved.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Payment Pending"
          value={formatINR(pendingTotal)}
          icon={Clock}
          subtitle={`${pendingCount} invoice${pendingCount === 1 ? "" : "s"}`}
        />
        <StatCard
          title="Held in Escrow"
          value={formatINR(escrowTotal)}
          icon={Lock}
          subtitle={`${escrowCount} active booking${escrowCount === 1 ? "" : "s"}`}
        />
        <StatCard title="Released to Partners" value={formatINR(releasedTotal)} icon={CheckCircle2} />
        <StatCard title="Next Auto-Approval" value="Apr 22" icon={Calendar} subtitle="INV-PMA-2031" />
      </div>

      {/* Escrow workflow strip */}
      <div className="bg-card rounded-2xl border border-border p-6 mb-10">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <h2 className="font-semibold font-[var(--font-heading)] text-foreground">How escrow protects you</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {escrowSteps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.key} className="relative">
                <div className="flex flex-col items-start gap-2 p-3 rounded-xl bg-muted/40 h-full">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                      {i + 1}
                    </div>
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{s.label}</p>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bookings list */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Booking Invoices</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Track each booking through the escrow lifecycle.
          </p>
        </div>

        <div className="divide-y divide-border">
          {bookings.map((b) => {
            const badge = statusToBadge(b.status);
            const t = total(b);
            const idx = stepIndex(b.status);
            return (
              <div key={b.id} className="p-6 hover:bg-muted/20 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{b.invoiceNo}</span>
                      <StatusBadge status={badge.variant}>{badge.label}</StatusBadge>
                    </div>
                    <h3 className="font-semibold text-foreground truncate">{b.campaign}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {b.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {b.duration}
                      </span>
                      {b.status === "payment_pending" && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> Due {b.dueDate}
                        </span>
                      )}
                      {b.approvalDeadline && b.status === "proof_review" && (
                        <span className="inline-flex items-center gap-1 text-warning">
                          <Clock className="w-3.5 h-3.5" /> Auto-approves {b.approvalDeadline}
                        </span>
                      )}
                    </div>

                    {/* Mini progress bar */}
                    <div className="mt-4 flex items-center gap-1.5">
                      {escrowSteps.map((s, i) => (
                        <div
                          key={s.key}
                          className={`h-1.5 flex-1 rounded-full ${
                            i <= idx ? "bg-primary" : "bg-muted"
                          }`}
                          title={s.label}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between lg:justify-end gap-6 lg:gap-6 lg:w-auto">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Total (T = O+E+F + GST)</p>
                      <p className="text-xl font-bold font-[var(--font-heading)] text-foreground">
                        {formatINR(t)}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        O {formatINR(b.ownerPayout)} · E {formatINR(b.executionCost)} · F {formatINR(b.platformFee)}
                      </p>
                    </div>

                    {b.status === "payment_pending" && (
                      <Button onClick={() => setSelected(b)} className="cursor-pointer">
                        <IndianRupee className="w-4 h-4 mr-1" /> Pay Now
                      </Button>
                    )}
                    {b.status === "proof_review" && (
                      <Button onClick={() => handleApproveProof(b.id)} className="cursor-pointer">
                        <CheckCircle2 className="w-4 h-4 mr-1" /> Approve Proof
                      </Button>
                    )}
                    {(b.status === "in_escrow" || b.status === "awaiting_proof" || b.status === "released") && (
                      <Button variant="outline" className="cursor-pointer">
                        <Receipt className="w-4 h-4 mr-1" /> Invoice
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Initiation Dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-[var(--font-heading)]">Pay into Escrow</DialogTitle>
            <DialogDescription>
              {selected?.invoiceNo} · Funds are held safely by PinMyAds and only released after you approve proof of execution.
            </DialogDescription>
          </DialogHeader>

          {selected && (
            <div className="space-y-5">
              {/* T = O + E + F breakdown */}
              <div className="bg-muted/40 rounded-xl p-4 space-y-2">
                <p className="text-sm font-medium text-foreground">{selected.campaign}</p>
                <p className="text-xs text-muted-foreground">{selected.location} · {selected.duration}</p>
                <Separator className="my-2" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Supply partner payout (O)</span>
                  <span className="text-foreground">{formatINR(selected.ownerPayout)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Execution cost (E)</span>
                  <span className="text-foreground">{formatINR(selected.executionCost)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Platform fee (F)</span>
                  <span className="text-foreground">{formatINR(selected.platformFee)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (18%)</span>
                  <span className="text-foreground">{formatINR(selected.gst)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-semibold">
                  <span className="text-foreground">Total Payable (T)</span>
                  <span className="text-foreground">{formatINR(total(selected))}</span>
                </div>
              </div>

              {/* Escrow notice */}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-xs text-foreground">
                  <p className="font-medium">Escrow protection</p>
                  <p className="text-muted-foreground mt-0.5">
                    Partner payout (O) is released only after you approve the proof of execution, or auto-approves after 48 hours.
                  </p>
                </div>
              </div>

              {/* Payment method */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Select Payment Method</Label>
                <RadioGroup value={method} onValueChange={setMethod} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {paymentMethods.map((m) => {
                    const Icon = m.icon;
                    const active = method === m.id;
                    return (
                      <label
                        key={m.id}
                        htmlFor={`pm-${m.id}`}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          active ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                        }`}
                      >
                        <RadioGroupItem id={`pm-${m.id}`} value={m.id} />
                        <Icon className="w-5 h-5 text-primary" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground">{m.label}</p>
                          <p className="text-xs text-muted-foreground truncate">{m.description}</p>
                        </div>
                      </label>
                    );
                  })}
                </RadioGroup>
              </div>

              {method === "upi" && (
                <div>
                  <Label htmlFor="upi-id" className="text-sm">UPI ID</Label>
                  <Input id="upi-id" placeholder="yourname@bank" className="mt-1" />
                </div>
              )}

              {method === "card" && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <Label htmlFor="card-no" className="text-sm">Card Number</Label>
                    <Input id="card-no" placeholder="1234 5678 9012 3456" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="exp" className="text-sm">Expiry</Label>
                    <Input id="exp" placeholder="MM/YY" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-sm">CVV</Label>
                    <Input id="cvv" placeholder="123" className="mt-1" />
                  </div>
                </div>
              )}

              {method === "neft" && (
                <div className="bg-muted/40 rounded-lg p-3 space-y-1 text-xs">
                  <p className="font-medium text-foreground mb-1">PinMyAds Escrow Account</p>
                  <p className="text-muted-foreground">A/C Name: PinMyAds Escrow Trust</p>
                  <p className="text-muted-foreground">A/C No: 50200012345678 · IFSC: HDFC0000123</p>
                  <p className="text-muted-foreground">Reference: {selected.invoiceNo}</p>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-success" />
                256-bit SSL · PCI-DSS compliant · Escrow operated by partner bank
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)} disabled={processing} className="cursor-pointer">
              Cancel
            </Button>
            <Button onClick={handlePay} disabled={processing} className="cursor-pointer">
              {processing ? "Processing…" : `Pay ${selected ? formatINR(total(selected)) : ""} into Escrow`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
