
import type { Review } from "../../data/reviews";
import RatingStars from "../ui/RatingStars";

const ReviewItem = ({ review }: { review: Review }) => {
  return (
    <div className="border-b border-gray-200 py-4">
      <RatingStars value={review.rating} />

      <p className="mt-2 text-sm text-gray-600">
        {review.comment}
      </p>

      <p className="mt-2 text-xs font-semibold text-black">
        {review.name}{" "}
        <span className="font-normal text-gray-400">
          • {review.time}
        </span>
      </p>
    </div>
  );
};

export default ReviewItem;
