import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { StatusBadge } from "@/components/StatusBadge";
import { MapPin, ArrowLeft, CalendarIcon, IndianRupee, Target, Layers, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/advertiser/new-campaign")({
  head: () => ({
    meta: [{ title: "New Campaign — PinMyAds" }],
  }),
  component: NewCampaignPage,
});

const formatOptions = [
  { value: "billboard", label: "Billboard" },
  { value: "hoarding", label: "Hoarding" },
  { value: "bus-shelter", label: "Bus Shelter" },
  { value: "digital-screen", label: "Digital Screen" },
  { value: "transit", label: "Transit (Bus/Metro Wrap)" },
  { value: "mall-media", label: "Mall Media" },
  { value: "pole-kiosk", label: "Pole Kiosk" },
  { value: "unipole", label: "Unipole" },
];

const cityOptions = [
  "Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad", "Chennai",
  "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow",
];

function NewCampaignPage() {
  const navigate = useNavigate();
  const [objective, setObjective] = useState("");
  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [campaignType, setCampaignType] = useState<string>("single");

  const toggleFormat = (value: string) => {
    setSelectedFormats((prev) =>
      prev.includes(value) ? prev.filter((f) => f !== value) : [...prev, value]
    );
  };

  const handleSubmit = () => {
    if (!objective.trim()) {
      toast.error("Please enter a campaign objective.");
      return;
    }
    if (!city) {
      toast.error("Please select a city.");
      return;
    }
    if (!startDate || !endDate) {
      toast.error("Please select campaign duration.");
      return;
    }
    if (selectedFormats.length === 0) {
      toast.error("Please select at least one format.");
      return;
    }
    toast.success("Campaign requirement submitted!", {
      description: "You'll see matching inventory shortly.",
    });
    navigate({ to: "/dashboard/advertiser" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/dashboard/advertiser">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold font-[var(--font-heading)] text-foreground">New Campaign</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Define Your Requirement</h1>
          <p className="text-muted-foreground mt-1">Tell us what you're looking for — we'll match you with the best outdoor ad spaces.</p>
        </div>

        <div className="space-y-8">
          {/* Campaign Type */}
          <section className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Campaign Type</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCampaignType("single")}
                className={cn(
                  "rounded-xl border-2 p-4 text-left transition-all",
                  campaignType === "single"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground/30"
                )}
              >
                <p className="font-medium text-foreground">Single Asset Booking</p>
                <p className="text-sm text-muted-foreground mt-1">Book one specific ad space</p>
              </button>
              <button
                type="button"
                onClick={() => setCampaignType("multi")}
                className={cn(
                  "rounded-xl border-2 p-4 text-left transition-all",
                  campaignType === "multi"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground/30"
                )}
              >
                <p className="font-medium text-foreground">Multi-Asset Campaign</p>
                <p className="text-sm text-muted-foreground mt-1">Book multiple spaces across locations</p>
              </button>
            </div>
          </section>

          {/* Objective */}
          <section className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Objective</h2>
            </div>
            <div className="space-y-2">
              <Label htmlFor="objective">What do you want to achieve?</Label>
              <Textarea
                id="objective"
                placeholder="e.g. Brand awareness for product launch in metro cities, drive footfall to new store in Andheri West…"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="min-h-[100px] rounded-xl"
              />
            </div>
          </section>

          {/* Location */}
          <section className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Location / Geography</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>City</Label>
                <Select value={city} onValueChange={setCity}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cityOptions.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="locality">Locality / Area (optional)</Label>
                <Input
                  id="locality"
                  placeholder="e.g. Bandra, Connaught Place"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="rounded-xl"
                />
              </div>
            </div>
            {/* Map placeholder */}
            <div className="mt-4 rounded-xl border border-dashed border-border bg-muted/30 h-48 flex items-center justify-center">
              <p className="text-sm text-muted-foreground">🗺️ Map picker coming soon</p>
            </div>
          </section>

          {/* Budget */}
          <section className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <IndianRupee className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Budget</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budgetMin">Minimum (₹)</Label>
                <Input
                  id="budgetMin"
                  type="number"
                  placeholder="50,000"
                  value={budgetMin}
                  onChange={(e) => setBudgetMin(e.target.value)}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetMax">Maximum (₹)</Label>
                <Input
                  id="budgetMax"
                  type="number"
                  placeholder="5,00,000"
                  value={budgetMax}
                  onChange={(e) => setBudgetMax(e.target.value)}
                  className="rounded-xl"
                />
              </div>
            </div>
          </section>

          {/* Duration */}
          <section className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <CalendarIcon className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Duration</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal rounded-xl",
                        !startDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP") : "Pick start date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={setStartDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal rounded-xl",
                        !endDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? format(endDate, "PPP") : "Pick end date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={endDate}
                      onSelect={setEndDate}
                      disabled={(date) => date < (startDate || new Date())}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            {startDate && endDate && (
              <div className="mt-3">
                <StatusBadge status="info">
                  {Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))} days
                </StatusBadge>
              </div>
            )}
          </section>

          {/* Preferred Formats */}
          <section className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">Preferred Format / Type</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-3">Select one or more ad formats you're interested in.</p>
            <div className="flex flex-wrap gap-2">
              {formatOptions.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => toggleFormat(f.value)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                    selectedFormats.includes(f.value)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground border-border hover:border-primary/50"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </section>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 pb-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/dashboard/advertiser">Cancel</Link>
            </Button>
            <Button size="lg" onClick={handleSubmit}>
              Submit Requirement <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
