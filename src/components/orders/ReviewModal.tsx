import { useState } from "react";
import Button from "../ui/Button";
import { X } from "lucide-react";
import { FaStar } from "react-icons/fa";

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (rating: number, review: string) => void;
}

const ReviewModal = ({ open, onClose, onSubmit }: ReviewModalProps) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/40">
      {/* Bottom Sheet */}
      <div className="w-full rounded-t-2xl bg-white p-4 animate-slideUp">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Leave a Review</h3>
          <button onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <hr className="mb-4" />

        {/* Content */}
        <p className="text-sm font-medium">How was your order?</p>
        <p className="mb-4 text-xs text-gray-400">
          Please give your rating and also your review.
        </p>

        {/* Stars */}
        <div className="mb-4 flex gap-2 justify-center">
          {[1, 2, 3, 4, 5].map(star => (
            <FaStar
              key={star}
              size={28}
              onClick={() => setRating(star)}
              className={`cursor-pointer ${
                rating >= star
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Review Input */}
        <textarea
          placeholder="Write your review..."
          rows={4}
          value={review}
          onChange={e => setReview(e.target.value)}
          className="mb-4 w-full resize-none rounded-xl border border-gray-300 p-3 text-sm outline-none"
        />

        {/* Submit */}
        <Button
          fullWidth
          disabled={rating === 0}
          className={rating === 0 ? "bg-gray-300 text-gray-500" : ""}
          onClick={() => {
            onSubmit(rating, review);
            setRating(0);
            setReview("");
            onClose();
          }}
        >
          Submit
        </Button>
      </div>
    </div>
  );
};

export default ReviewModal;
