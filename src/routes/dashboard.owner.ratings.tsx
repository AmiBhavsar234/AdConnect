import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/owner/ratings")({
  head: () => ({
    meta: [{ title: "Ratings & Reviews — PinMyAds" }],
  }),
  component: RatingsScreen,
});

const advertiserRatings = [
  { id: 1, advertiser: "Coca-Cola India", campaign: "Summer Sale", rating: 4.5, review: "Great communication and timely payments. Would work with them again.", date: "10 Dec 2025" },
  { id: 2, advertiser: "Swiggy", campaign: "App Launch", rating: 5, review: "Excellent collaboration. Professional team.", date: "18 Apr 2026" },
  { id: 3, advertiser: "Amazon India", campaign: "Diwali Promo", rating: 3.5, review: "Good campaign but delayed initial communication.", date: "20 Nov 2025" },
];

function StarRating({ rating, onRate, interactive = false }: { rating: number; onRate?: (r: number) => void; interactive?: boolean }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onRate?.(star)}
          className={interactive ? "hover:scale-110 transition-transform" : ""}
        >
          <Star
            className={`w-5 h-5 ${star <= rating ? "fill-warning text-warning" : "text-border"}`}
          />
        </button>
      ))}
    </div>
  );
}

function RatingsScreen() {
  const [submitRating, setSubmitRating] = useState(0);
  const [review, setReview] = useState("");

  const handleSubmit = () => {
    if (submitRating === 0) {
      toast.error("Please select a rating.");
      return;
    }
    toast.success("Rating submitted successfully!");
    setSubmitRating(0);
    setReview("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold font-[var(--font-heading)] text-foreground mb-2">Ratings & Reviews</h1>
      <p className="text-muted-foreground mb-8">Rate advertisers and view your received ratings.</p>

      {/* Submit Rating */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Star className="w-5 h-5" /> Submit a Rating</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label>Booking ID</Label>
            <input
              className="flex h-9 w-full max-w-xs rounded-md border border-input bg-transparent px-3 py-1 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              placeholder="e.g. BK-002"
            />
          </div>

          <div className="space-y-2">
            <Label>Your Rating</Label>
            <StarRating rating={submitRating} onRate={setSubmitRating} interactive />
          </div>

          <div className="space-y-2">
            <Label>Review (optional)</Label>
            <Textarea
              placeholder="Share your experience working with this advertiser..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={3}
            />
          </div>

          <Button onClick={handleSubmit}>
            <Send className="w-4 h-4 mr-1" /> Submit Rating
          </Button>
        </CardContent>
      </Card>

      {/* Advertiser Ratings */}
      <Card>
        <CardHeader>
          <CardTitle>Advertiser Ratings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {advertiserRatings.map((r) => (
            <div key={r.id} className="border border-border rounded-xl p-4 hover:bg-muted/20 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-foreground">{r.advertiser}</p>
                  <p className="text-xs text-muted-foreground">{r.campaign} · {r.date}</p>
                </div>
                <StarRating rating={r.rating} />
              </div>
              <p className="text-sm text-muted-foreground">{r.review}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
