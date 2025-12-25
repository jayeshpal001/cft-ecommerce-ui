import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import { reviews } from "../../data/reviews";
import { Star } from "lucide-react";
import RatingStars from "../../components/ui/RatingStars";
import ReviewItem from "../../components/review/ReviewItem";
import { PiBellBold } from "react-icons/pi";

const Reviews = () => {
  return (
    <PageLayout showBottomNav={false}>
      {/* Header */}
      <PageHeader title="Reviews" rightIcon={<PiBellBold className="text-xl text-black" />} />
      <hr className="text-gray-400" />

      {/* Summary */}
      <div className="py-4">
        <div className="flex items-center gap-3">
          <h2 className="text-4xl font-bold">4.0</h2>

          <div>
            <RatingStars value={4} />
            <p className="text-xs text-gray-400">1034 Ratings</p>
          </div>
        </div>

        {/* Rating Bars */}
        <div className="mt-4 space-y-2">
          {[5, 4, 3, 2, 1].map((star, index) => (
            <div key={star} className="flex items-center gap-3">
              {/* Stars (Filled + Unfilled) */}
              <div className="flex gap-1 w-20">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={
                      i < star
                        ? "fill-[#FFA928] text-[#FFA928]"
                        : "fill-gray-200 text-gray-200"
                    }
                  />
                ))}
              </div>

              {/* Progress Bar */}
              <div className="h-1 flex-1 rounded bg-gray-200">
                <div
                  className="h-1 rounded bg-black"
                  style={{ width: `${80 - index * 15}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    <hr className="text-gray-400" />
      {/* Reviews List */}
      <div className="pt-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">{reviews.length} Reviews</p>

          <span className="text-xs text-gray-500">Most Relevant</span>
        </div>

        {reviews.map((review) => (
          <ReviewItem key={review.id} review={review} />
        ))}
      </div>
    </PageLayout>
  );
};

export default Reviews;
