import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { StatusBadge } from "@/components/StatusBadge";
import {
  MapPin,
  ArrowLeft,
  Upload,
  CalendarIcon,
  IndianRupee,
  Ruler,
  Eye,
  Layers,
  Tag,
  Clock,
  Send,
} from "lucide-react";
import { format } from "date-fns";

export const Route = createFileRoute("/dashboard/owner/add-asset")({
  head: () => ({
    meta: [{ title: "Add Asset — PinMyAds" }],
  }),
  component: AddAssetPage,
});

const assetTypes = [
  "Billboard",
  "Sign Board",
  "Vehicle",
  "Wall",
  "Digital Screen",
  "Rooftop / Terrace",
  "Compound Wall",
  "Empty Plot / Land",
  "Bus Shelter",
  "Hoarding",
];

const visibilityOptions = [
  "High Traffic Road",
  "Highway",
  "Residential Area",
  "Commercial Zone",
  "Near Mall / Market",
  "Railway Station Area",
  "Airport Zone",
];

const bookingRules = [
  "Minimum 7 days",
  "Minimum 15 days",
  "Minimum 30 days",
  "Minimum 90 days",
  "No minimum",
];

function AddAssetPage() {
  const navigate = useNavigate();

  // Asset Layer
  const [assetName, setAssetName] = useState("");
  const [assetType, setAssetType] = useState("");
  const [locationAddress, setLocationAddress] = useState("");
  const [city, setCity] = useState("");
  const [gpsLat, setGpsLat] = useState("");
  const [gpsLng, setGpsLng] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [dimensionUnit, setDimensionUnit] = useState("ft");
  const [selectedVisibility, setSelectedVisibility] = useState<string[]>([]);
  const [description, setDescription] = useState("");

  // Format Layer
  const [formatName, setFormatName] = useState("");
  const [illumination, setIllumination] = useState("");
  const [material, setMaterial] = useState("");

  // Pricing Layer
  const [basePrice, setBasePrice] = useState("");
  const [executionCost, setExecutionCost] = useState("");
  const [pricingPeriod, setPricingPeriod] = useState("monthly");

  // Availability Layer
  const [availableFrom, setAvailableFrom] = useState<Date | undefined>();
  const [availableTo, setAvailableTo] = useState<Date | undefined>();
  const [bookingRule, setBookingRule] = useState("");

  function toggleVisibility(v: string) {
    setSelectedVisibility((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );
  }

  function handleSubmit() {
    navigate({ to: "/dashboard/owner" });
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/dashboard/owner">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </Link>
          </Button>
          <div className="h-6 w-px bg-border" />
          <h1 className="text-lg font-bold font-[var(--font-heading)] text-foreground">
            Add New Asset
          </h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ─── ASSET LAYER ─── */}
        <section className="bg-card rounded-2xl border border-border p-6 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Layers className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">
              Asset Details
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="assetName">Asset Name</Label>
              <Input
                id="assetName"
                placeholder="e.g. Marine Drive Billboard"
                value={assetName}
                onChange={(e) => setAssetName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Asset Type</Label>
              <Select value={assetType} onValueChange={setAssetType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {assetTypes.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <MapPin className="w-4 h-4 text-primary" /> Location (GPS)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  placeholder="Full address of the asset"
                  value={locationAddress}
                  onChange={(e) => setLocationAddress(e.target.value)}
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="e.g. Mumbai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="lat">Latitude</Label>
                <Input
                  id="lat"
                  type="number"
                  placeholder="19.0760"
                  value={gpsLat}
                  onChange={(e) => setGpsLat(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lng">Longitude</Label>
                <Input
                  id="lng"
                  type="number"
                  placeholder="72.8777"
                  value={gpsLng}
                  onChange={(e) => setGpsLng(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Dimensions */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Ruler className="w-4 h-4 text-primary" /> Dimensions
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="width">Width</Label>
                <Input
                  id="width"
                  type="number"
                  placeholder="20"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="10"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Unit</Label>
                <Select value={dimensionUnit} onValueChange={setDimensionUnit}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ft">Feet</SelectItem>
                    <SelectItem value="m">Meters</SelectItem>
                    <SelectItem value="in">Inches</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Photos */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Upload className="w-4 h-4 text-primary" /> Photos
            </div>
            <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center gap-3 text-center bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                Drag & drop photos or{" "}
                <span className="text-primary font-medium">browse</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Upload up to 10 images (JPG, PNG — max 5 MB each)
              </p>
            </div>
          </div>

          {/* Visibility Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Eye className="w-4 h-4 text-primary" /> Visibility Details
            </div>
            <div className="flex flex-wrap gap-2">
              {visibilityOptions.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => toggleVisibility(v)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                    selectedVisibility.includes(v)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/40"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea
              id="desc"
              placeholder="Describe the asset, nearby landmarks, traffic footfall…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
        </section>

        {/* ─── FORMAT LAYER ─── */}
        <section className="bg-card rounded-2xl border border-border p-6 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Tag className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">
              Format Management
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2">
              <Label htmlFor="formatName">Format Name</Label>
              <Input
                id="formatName"
                placeholder="e.g. Front-Lit Flex"
                value={formatName}
                onChange={(e) => setFormatName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Illumination</Label>
              <Select value={illumination} onValueChange={setIllumination}>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="non-lit">Non-Lit</SelectItem>
                  <SelectItem value="front-lit">Front-Lit</SelectItem>
                  <SelectItem value="back-lit">Back-Lit</SelectItem>
                  <SelectItem value="digital/led">Digital / LED</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="material">Material</Label>
              <Input
                id="material"
                placeholder="e.g. Vinyl, Flex"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* ─── PRICING LAYER ─── */}
        <section className="bg-card rounded-2xl border border-border p-6 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <IndianRupee className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">
              Pricing Setup
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2">
              <Label htmlFor="basePrice">Owner Base Price (₹)</Label>
              <Input
                id="basePrice"
                type="number"
                placeholder="50000"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="execCost">Execution Cost (₹)</Label>
              <Input
                id="execCost"
                type="number"
                placeholder="8000"
                value={executionCost}
                onChange={(e) => setExecutionCost(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Pricing Period</Label>
              <Select value={pricingPeriod} onValueChange={setPricingPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Per Day</SelectItem>
                  <SelectItem value="weekly">Per Week</SelectItem>
                  <SelectItem value="monthly">Per Month</SelectItem>
                  <SelectItem value="quarterly">Per Quarter</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {basePrice && executionCost && (
            <div className="bg-muted/30 rounded-xl p-4 flex items-center gap-3">
              <IndianRupee className="w-4 h-4 text-primary" />
              <span className="text-sm text-foreground">
                <span className="font-medium">Total listing price:</span>{" "}
                ₹{(Number(basePrice) + Number(executionCost)).toLocaleString("en-IN")}{" "}
                / {pricingPeriod}
              </span>
            </div>
          )}
        </section>

        {/* ─── AVAILABILITY LAYER ─── */}
        <section className="bg-card rounded-2xl border border-border p-6 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">
              Availability Calendar
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2">
              <Label>Available From</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {availableFrom ? format(availableFrom, "dd MMM yyyy") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={availableFrom} onSelect={setAvailableFrom} />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label>Available To</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {availableTo ? format(availableTo, "dd MMM yyyy") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={availableTo} onSelect={setAvailableTo} />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label>Booking Rule</Label>
              <Select value={bookingRule} onValueChange={setBookingRule}>
                <SelectTrigger>
                  <SelectValue placeholder="Select rule" />
                </SelectTrigger>
                <SelectContent>
                  {bookingRules.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* ─── SUBMIT ─── */}
        <section className="bg-card rounded-2xl border border-border p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Send className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground">
              Submit Listing
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Once submitted, your listing will be reviewed by our team. You'll receive a notification when it's approved.
          </p>
          <div className="flex items-center gap-3">
            <StatusBadge status="warning">Pending Review</StatusBadge>
            <span className="text-xs text-muted-foreground">Average approval time: 24–48 hours</span>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" asChild>
              <Link to="/dashboard/owner">Cancel</Link>
            </Button>
            <Button size="lg" onClick={handleSubmit}>
              <Send className="w-4 h-4 mr-1" /> Submit for Review
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
