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
} from "lucide-react";

export const Route = createFileRoute("/dashboard/advertiser/payments")({
  head: () => ({
    meta: [{ title: "Payments — PinMyAds" }],
  }),
  component: PaymentsPage,
});

type BookingStatus = "payment_pending" | "confirmed" | "paid";

interface Booking {
  id: string;
  campaign: string;
  location: string;
  duration: string;
  amount: number;
  gst: number;
  status: BookingStatus;
  invoiceNo: string;
  dueDate: string;
}

const initialBookings: Booking[] = [
  {
    id: "BK-2041",
    campaign: "Mumbai Metro Billboard Campaign",
    location: "Andheri West, Mumbai",
    duration: "Mar 15 – Apr 15, 2026",
    amount: 250000,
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
    amount: 320000,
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
    amount: 95000,
    gst: 17100,
    status: "confirmed",
    invoiceNo: "INV-PMA-2034",
    dueDate: "Mar 28, 2026",
  },
  {
    id: "BK-2028",
    campaign: "Delhi Highway Hoarding",
    location: "NH-48, Gurugram",
    duration: "Feb 1 – Mar 1, 2026",
    amount: 180000,
    gst: 32400,
    status: "paid",
    invoiceNo: "INV-PMA-2028",
    dueDate: "Jan 28, 2026",
  },
];

const paymentMethods = [
  { id: "upi", label: "UPI", description: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", description: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", description: "All major Indian banks", icon: Building2 },
  { id: "wallet", label: "Wallet", description: "Paytm, Mobikwik, Amazon Pay", icon: Wallet },
];

function statusToBadge(status: BookingStatus) {
  if (status === "paid") return { variant: "success" as const, label: "Paid" };
  if (status === "confirmed") return { variant: "info" as const, label: "Confirmed" };
  return { variant: "warning" as const, label: "Payment Pending" };
}

function formatINR(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function PaymentsPage() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [method, setMethod] = useState<string>("upi");
  const [processing, setProcessing] = useState(false);

  const pendingTotal = bookings
    .filter((b) => b.status === "payment_pending")
    .reduce((sum, b) => sum + b.amount + b.gst, 0);

  const paidTotal = bookings
    .filter((b) => b.status === "paid")
    .reduce((sum, b) => sum + b.amount + b.gst, 0);

  const confirmedCount = bookings.filter((b) => b.status === "confirmed" || b.status === "paid").length;
  const pendingCount = bookings.filter((b) => b.status === "payment_pending").length;

  const handlePay = () => {
    if (!selected) return;
    setProcessing(true);
    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) => (b.id === selected.id ? { ...b, status: "confirmed" as BookingStatus } : b)),
      );
      setProcessing(false);
      setSelected(null);
      toast.success("Payment successful", {
        description: `${selected.invoiceNo} has been confirmed.`,
      });
    }, 1500);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Payments</h1>
        <p className="text-muted-foreground mt-1">Initiate payments and track booking status.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Pending Amount" value={formatINR(pendingTotal)} icon={Clock} subtitle={`${pendingCount} invoice${pendingCount === 1 ? "" : "s"}`} />
        <StatCard title="Confirmed Bookings" value={confirmedCount} icon={CheckCircle2} subtitle="Active & paid" />
        <StatCard title="Paid This Quarter" value={formatINR(paidTotal)} icon={Receipt} />
        <StatCard title="Next Due" value="Apr 25" icon={Calendar} subtitle="INV-PMA-2041" />
      </div>

      {/* Bookings list */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Booking Invoices</h2>
          <p className="text-sm text-muted-foreground mt-1">Pay pending invoices to confirm your bookings.</p>
        </div>

        <div className="divide-y divide-border">
          {bookings.map((b) => {
            const badge = statusToBadge(b.status);
            const total = b.amount + b.gst;
            return (
              <div
                key={b.id}
                className="p-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 hover:bg-muted/30 transition-colors"
              >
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
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Due {b.dueDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-6 lg:gap-8 lg:w-auto">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total (incl. GST)</p>
                    <p className="text-xl font-bold font-[var(--font-heading)] text-foreground">
                      {formatINR(total)}
                    </p>
                  </div>

                  {b.status === "payment_pending" ? (
                    <Button onClick={() => setSelected(b)} className="cursor-pointer">
                      <IndianRupee className="w-4 h-4 mr-1" /> Pay Now
                    </Button>
                  ) : (
                    <Button variant="outline" className="cursor-pointer">
                      <Receipt className="w-4 h-4 mr-1" /> Invoice
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Initiation Dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-[var(--font-heading)]">Complete Payment</DialogTitle>
            <DialogDescription>
              Secure payment for {selected?.invoiceNo}. Booking confirms instantly on success.
            </DialogDescription>
          </DialogHeader>

          {selected && (
            <div className="space-y-5">
              {/* Order summary */}
              <div className="bg-muted/40 rounded-xl p-4 space-y-2">
                <p className="text-sm font-medium text-foreground">{selected.campaign}</p>
                <p className="text-xs text-muted-foreground">{selected.location} · {selected.duration}</p>
                <Separator className="my-2" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">{formatINR(selected.amount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (18%)</span>
                  <span className="text-foreground">{formatINR(selected.gst)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-semibold">
                  <span className="text-foreground">Total Payable</span>
                  <span className="text-foreground">{formatINR(selected.amount + selected.gst)}</span>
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

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-success" />
                256-bit SSL encrypted · PCI-DSS compliant
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)} disabled={processing} className="cursor-pointer">
              Cancel
            </Button>
            <Button onClick={handlePay} disabled={processing} className="cursor-pointer">
              {processing ? "Processing…" : `Pay ${selected ? formatINR(selected.amount + selected.gst) : ""}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
