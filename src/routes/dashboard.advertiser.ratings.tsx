import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatCard } from "@/components/StatCard";
import { Star, MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/advertiser/ratings")({
  head: () => ({
    meta: [{ title: "Ratings & Reviews — PinMyAds" }],
  }),
  component: RatingsPage,
});

const completedCampaigns = [
  { id: "1", label: "Delhi Highway Hoarding — NH8 Hoarding (Mar 2026)" },
  { id: "2", label: "Pune Mall Media Drive — Phoenix Marketcity (Feb 2026)" },
  { id: "3", label: "Chennai Airport Digital — T2 Concourse (Jan 2026)" },
];

const pastRatings = [
  { id: 1, asset: "Marine Drive Billboard", owner: "Mumbai Outdoors Pvt Ltd", rating: 5, comment: "Premium location, excellent visibility. PoE was uploaded on time with great quality images.", date: "Mar 20, 2026" },
  { id: 2, asset: "MG Road Hoarding", owner: "Bangalore Skyline Media", rating: 4, comment: "Good execution overall. Minor delay in installation but quickly resolved.", date: "Feb 28, 2026" },
  { id: 3, asset: "Jubilee Hills Bus Shelter", owner: "Hyderabad Transit Ads", rating: 5, comment: "Highly professional. Clear communication throughout the campaign duration.", date: "Feb 10, 2026" },
];

function StarRating({ value, onChange, size = 6 }: { value: number; onChange?: (v: number) => void; size?: number }) {
  const [hover, setHover] = useState(0);
  const display = hover || value;
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange?.(n)}
          onMouseEnter={() => onChange && setHover(n)}
          onMouseLeave={() => onChange && setHover(0)}
          className={onChange ? "cursor-pointer transition-transform hover:scale-110" : "cursor-default"}
          disabled={!onChange}
        >
          <Star
            className={`w-${size} h-${size} ${n <= display ? "fill-warning text-warning" : "text-muted-foreground"}`}
            style={{ width: `${size * 4}px`, height: `${size * 4}px` }}
          />
        </button>
      ))}
    </div>
  );
}

function RatingsPage() {
  const [campaign, setCampaign] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (!campaign || rating === 0) {
      toast.error("Please select a campaign and provide a rating.");
      return;
    }
    toast.success("Rating submitted!", { description: "Thank you for your feedback." });
    setCampaign("");
    setRating(0);
    setComment("");
  };

  const avgRating = (pastRatings.reduce((sum, r) => sum + r.rating, 0) / pastRatings.length).toFixed(1);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground">Ratings & Reviews</h1>
        <p className="text-muted-foreground mt-1">Rate space owners and view your submitted feedback history.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <StatCard title="Ratings Submitted" value={pastRatings.length} icon={MessageSquare} />
        <StatCard title="Avg. Rating Given" value={avgRating} icon={Star} subtitle="out of 5" />
        <StatCard title="Pending Reviews" value={completedCampaigns.length} icon={Star} subtitle="completed campaigns" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submit rating */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground mb-4">Submit a Rating</h2>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="campaign">Select Completed Campaign</Label>
              <Select value={campaign} onValueChange={setCampaign}>
                <SelectTrigger id="campaign">
                  <SelectValue placeholder="Choose a campaign to rate" />
                </SelectTrigger>
                <SelectContent>
                  {completedCampaigns.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Your Rating</Label>
              <StarRating value={rating} onChange={setRating} size={8} />
              {rating > 0 && (
                <p className="text-sm text-muted-foreground">
                  {rating === 5 ? "Excellent" : rating === 4 ? "Very Good" : rating === 3 ? "Good" : rating === 2 ? "Fair" : "Poor"}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="comment">Comments (Optional)</Label>
              <Textarea
                id="comment"
                placeholder="Share your experience working with this space owner…"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
              />
            </div>

            <Button onClick={handleSubmit} className="w-full">
              <Send className="w-4 h-4 mr-1" /> Submit Rating
            </Button>
          </div>
        </div>

        {/* Past ratings */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold font-[var(--font-heading)] text-foreground mb-4">Your Past Ratings</h2>

          <div className="space-y-4">
            {pastRatings.map((r) => (
              <div key={r.id} className="border border-border rounded-xl p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{r.asset}</h3>
                    <p className="text-xs text-muted-foreground">{r.owner}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{r.date}</span>
                </div>
                <div className="mb-2">
                  <StarRating value={r.rating} size={4} />
                </div>
                <p className="text-sm text-muted-foreground italic">"{r.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
