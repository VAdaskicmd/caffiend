import { Star } from "@phosphor-icons/react";
import { averageRating } from "@/lib/utils";
import type { Review } from "@/types/store";

type ReviewSummaryProps = {
  reviews: Review[];
};

export function ReviewSummary({ reviews }: ReviewSummaryProps) {
  const avg = averageRating(reviews.map((review) => review.rating));

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2">
        <Star size={32} weight="regular" className="text-tertiary" />
        <span className="text-sm text-primary-foreground">
          {avg ? avg.toFixed(1) : "No rating yet"}
        </span>
      </div>
      <span className="text-sm text-gray-200">{reviews.length} reviews</span>
    </div>
  );
}
