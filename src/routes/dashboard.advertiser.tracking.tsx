import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { CheckCircle, PlayCircle, Flag, MapPin, Calendar, IndianRupee, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/dashboard/advertiser/tracking")({
  head: () => ({
    meta: [{ title: "Campaign Tracking — PinMyAds" }],
  }),
  component: TrackingPage,
});

type CampaignStatus = "confirmed" | "in-execution" | "completed";

const campaigns: Array<{
  id: number;
  name: string;
  location: string;
  dates: string;
  budget: string;
  status: CampaignStatus;
  progress: number;
}> = [
  { id: 1, name: "Mumbai Metro Billboard Campaign", location: "Mumbai, MH", dates: "Mar 15 – Apr 15", budget: "₹2,50,000", status: "in-execution", progress: 65 },
  { id: 2, name: "Bangalore Tech Park Digital", location: "Bengaluru, KA", dates: "Apr 20 – May 20", budget: "₹3,20,000", status: "confirmed", progress: 0 },
  { id: 3, name: "Hyderabad Bus Shelter Ads", location: "Hyderabad, TS", dates: "Apr 1 – Apr 30", budget: "₹95,000", status: "in-execution", progress: 80 },
  { id: 4, name: "Delhi Highway Hoarding", location: "Delhi NCR", dates: "Feb 1 – Mar 1", budget: "₹1,80,000", status: "completed", progress: 100 },
];

const statusMeta: Record<CampaignStatus, { label: string; variant: "info" | "warning" | "success"; icon: typeof CheckCircle }> = {
  confirmed: { label: "Confirmed", variant: "info", icon: CheckCircle },
  "in-execution": { label: "In Execution", variant: "warning", icon: PlayCircle },
  completed: { label: "Completed", variant: "success", icon: Flag },
};

function TrackingPage() {
  const [filter, setFilter] = useState<CampaignStatus | "all">("all");

  const filtered = filter === "all" ? campaigns : campaigns.filter((c) => c.status === filter);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Campaign Tracking</h1>
        <p className="text-muted-foreground mt-1">Live status of all your active and past campaigns.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <StatCard title="Confirmed" value={campaigns.filter((c) => c.status === "confirmed").length} icon={CheckCircle} />
        <StatCard title="In Execution" value={campaigns.filter((c) => c.status === "in-execution").length} icon={PlayCircle} />
        <StatCard title="Completed" value={campaigns.filter((c) => c.status === "completed").length} icon={Flag} />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {(["all", "confirmed", "in-execution", "completed"] as const).map((f) => (
          <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)}>
            {f === "all" ? "All Campaigns" : statusMeta[f].label}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((c) => {
          const meta = statusMeta[c.status];
          const Icon = meta.icon;
          return (
            <div key={c.id} className="bg-card rounded-2xl border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-foreground">{c.name}</h3>
                    <StatusBadge status={meta.variant}>
                      <Icon className="w-3 h-3 mr-1 inline" />
                      {meta.label}
                    </StatusBadge>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {c.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {c.dates}</span>
                    <span className="flex items-center gap-1"><IndianRupee className="w-3.5 h-3.5" /> {c.budget}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  View Details <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              {/* Timeline */}
              <div className="flex items-center gap-2 mt-4">
                {(["confirmed", "in-execution", "completed"] as const).map((step, idx) => {
                  const stepIndex = ["confirmed", "in-execution", "completed"].indexOf(c.status);
                  const isDone = idx <= stepIndex;
                  const StepIcon = statusMeta[step].icon;
                  return (
                    <div key={step} className="flex items-center flex-1">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isDone ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                          <StepIcon className="w-4 h-4" />
                        </div>
                        <span className={`text-xs mt-1 ${isDone ? "text-foreground font-medium" : "text-muted-foreground"}`}>{statusMeta[step].label}</span>
                      </div>
                      {idx < 2 && <div className={`flex-1 h-0.5 mx-2 ${idx < stepIndex ? "bg-primary" : "bg-muted"}`} />}
                    </div>
                  );
                })}
              </div>

              {c.status === "in-execution" && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Execution Progress</span>
                    <span>{c.progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
