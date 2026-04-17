import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { StatCard } from "@/components/StatCard";
import { CheckCircle, XCircle, Clock, MapPin, Calendar, Camera } from "lucide-react";
import { toast } from "sonner";
import poeBillboard from "@/assets/poe-billboard-1.jpg";
import poeBusShelter from "@/assets/poe-busshelter.jpg";
import poeHoarding from "@/assets/poe-hoarding.jpg";
import poeDigital from "@/assets/poe-digital.jpg";

export const Route = createFileRoute("/dashboard/advertiser/poe")({
  head: () => ({
    meta: [{ title: "Proof of Execution Review — PinMyAds" }],
  }),
  component: PoeReviewPage,
});

type PoeStatus = "pending" | "approved" | "rejected" | "auto-approved";

interface PoeItem {
  id: number;
  campaign: string;
  asset: string;
  location: string;
  uploadedAt: string;
  geoTag: string;
  status: PoeStatus;
  autoApprovesIn?: string;
  images: string[];
}

const initialPoes: PoeItem[] = [
  { id: 1, campaign: "Mumbai Metro Billboard Campaign", asset: "Marine Drive Billboard", location: "Mumbai, MH", uploadedAt: "Apr 16, 2026, 10:24 AM", geoTag: "18.9442°N, 72.8235°E", status: "pending", autoApprovesIn: "22h 15m", images: [poeBillboard, poeHoarding, poeDigital, poeBusShelter] },
  { id: 2, campaign: "Hyderabad Bus Shelter Ads", asset: "Jubilee Hills Shelter", location: "Hyderabad, TS", uploadedAt: "Apr 15, 2026, 4:12 PM", geoTag: "17.4239°N, 78.4078°E", status: "approved", images: [poeBusShelter, poeBillboard, poeDigital, poeHoarding, poeBusShelter, poeBillboard] },
  { id: 3, campaign: "Delhi Highway Hoarding", asset: "NH8 Hoarding", location: "Delhi NCR", uploadedAt: "Mar 2, 2026, 9:30 AM", geoTag: "28.6139°N, 77.2090°E", status: "auto-approved", images: [poeHoarding, poeBillboard, poeDigital] },
  { id: 4, campaign: "Bangalore Tech Park Digital", asset: "MG Road Screen", location: "Bengaluru, KA", uploadedAt: "Apr 14, 2026, 2:45 PM", geoTag: "12.9716°N, 77.5946°E", status: "rejected", images: [poeDigital, poeHoarding] },
];

const statusMeta: Record<PoeStatus, { label: string; variant: "warning" | "success" | "info" | "error" }> = {
  pending: { label: "Pending Review", variant: "warning" },
  approved: { label: "Approved", variant: "success" },
  "auto-approved": { label: "Auto-Approved", variant: "info" },
  rejected: { label: "Rejected", variant: "error" },
};

function PoeReviewPage() {
  const [items, setItems] = useState<PoeItem[]>(initialPoes);

  const handleApprove = (id: number) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, status: "approved" } : p)));
    toast.success("PoE Approved", { description: "Payment will be released to space owner." });
  };

  const handleReject = (id: number) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, status: "rejected" } : p)));
    toast.error("PoE Rejected", { description: "Space owner has been notified to re-submit." });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Proof of Execution Review</h1>
        <p className="text-muted-foreground mt-1">Review proofs uploaded by space owners. Unreviewed PoEs auto-approve in 24 hours.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
        <StatCard title="Pending Review" value={items.filter((i) => i.status === "pending").length} icon={Clock} />
        <StatCard title="Approved" value={items.filter((i) => i.status === "approved").length} icon={CheckCircle} />
        <StatCard title="Auto-Approved" value={items.filter((i) => i.status === "auto-approved").length} icon={CheckCircle} />
        <StatCard title="Rejected" value={items.filter((i) => i.status === "rejected").length} icon={XCircle} />
      </div>

      <div className="space-y-4">
        {items.map((p) => {
          const meta = statusMeta[p.status];
          const visibleImages = p.images.slice(0, 4);
          const remaining = p.images.length - visibleImages.length;
          return (
            <div key={p.id} className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="p-6 grid grid-cols-1 lg:grid-cols-[20rem_1fr] gap-6">
                {/* Image gallery */}
                <div className="grid grid-cols-2 gap-2 self-start">
                  {visibleImages.map((src, idx) => {
                    const isLast = idx === visibleImages.length - 1 && remaining > 0;
                    return (
                      <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-border bg-muted">
                        <img
                          src={src}
                          alt={`${p.asset} proof ${idx + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        {isLast && (
                          <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center text-background text-lg font-semibold">
                            +{remaining}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Details */}
                <div className="flex flex-col min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground truncate">{p.campaign}</h3>
                      <p className="text-sm text-muted-foreground">{p.asset}</p>
                    </div>
                    <StatusBadge status={meta.variant}>{meta.label}</StatusBadge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 shrink-0" /> <span className="truncate">{p.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4 shrink-0" /> <span className="truncate">{p.uploadedAt}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Camera className="w-4 h-4 shrink-0" /> {p.images.length} photos uploaded
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 shrink-0" /> <span className="truncate">Geo: {p.geoTag}</span>
                    </div>
                  </div>

                  {p.status === "pending" && (
                    <div className="mt-auto">
                      {p.autoApprovesIn && (
                        <p className="text-xs text-warning-foreground bg-warning/10 px-3 py-2 rounded-lg mb-3 inline-flex items-center">
                          <Clock className="w-3 h-3 mr-1" /> Auto-approves in {p.autoApprovesIn}
                        </p>
                      )}
                      <div className="flex gap-2">
                        <Button size="sm" variant="success" onClick={() => handleApprove(p.id)}>
                          <CheckCircle className="w-4 h-4 mr-1" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleReject(p.id)}>
                          <XCircle className="w-4 h-4 mr-1" /> Reject
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
