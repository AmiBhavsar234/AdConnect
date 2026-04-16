import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, MapPin, Clock, ImageIcon, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/owner/poe")({
  head: () => ({
    meta: [{ title: "Proof of Execution — PinMyAds" }],
  }),
  component: PoEScreen,
});

const poeEntries = [
  { id: 1, booking: "BK-002", asset: "MG Road Hoarding", campaign: "App Launch — Swiggy", status: "uploaded" as const, date: "20 Apr 2026" },
  { id: 2, booking: "BK-003", asset: "Marine Drive Billboard", campaign: "Diwali Promo — Amazon", status: "verified" as const, date: "15 Nov 2025" },
];

function PoEScreen() {
  const [files, setFiles] = useState<File[]>([]);
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");

  const handleUpload = () => {
    toast.success("Proof of Execution uploaded successfully!", {
      description: "Your PoE will be verified within 24 hours.",
    });
    setFiles([]);
    setLat("");
    setLng("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground mb-2">Proof of Execution</h1>
      <p className="text-muted-foreground mb-8">Upload photos with geo-tags to verify your ad placements.</p>

      {/* Upload Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Upload className="w-5 h-5" /> Upload PoE</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Booking ID</Label>
              <Input placeholder="e.g. BK-002" />
            </div>
            <div className="space-y-2">
              <Label>Date of Capture</Label>
              <Input type="date" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Upload Images</Label>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
              <ImageIcon className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-2">Drag & drop images or click to browse</p>
              <Input
                type="file"
                multiple
                accept="image/*"
                className="max-w-xs mx-auto"
                onChange={(e) => setFiles(Array.from(e.target.files || []))}
              />
              {files.length > 0 && (
                <p className="text-sm text-primary mt-2">{files.length} file(s) selected</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Latitude</Label>
              <Input placeholder="e.g. 18.9438" value={lat} onChange={(e) => setLat(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Longitude</Label>
              <Input placeholder="e.g. 72.8234" value={lng} onChange={(e) => setLng(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Timestamp</Label>
            <Input type="datetime-local" />
          </div>

          <Button size="lg" onClick={handleUpload}>
            <Upload className="w-4 h-4 mr-1" /> Submit PoE
          </Button>
        </CardContent>
      </Card>

      {/* History */}
      <Card>
        <CardHeader>
          <CardTitle>PoE History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Booking</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Campaign</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Asset</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {poeEntries.map((p) => (
                  <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground text-sm">{p.booking}</td>
                    <td className="px-4 py-3 text-foreground text-sm">{p.campaign}</td>
                    <td className="px-4 py-3 text-muted-foreground text-sm">{p.asset}</td>
                    <td className="px-4 py-3 text-muted-foreground text-sm">{p.date}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={p.status === "verified" ? "success" : "warning"}>
                        {p.status === "verified" ? "Verified" : "Under Review"}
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
