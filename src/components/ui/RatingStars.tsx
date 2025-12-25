import { Star } from "lucide-react";

const RatingStars = ({ value }: { value: number }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={20}
          className={
            i <= value
              ? "fill-[#FFA928] text-[#FFA928]"
              : "fill-gray-200 text-gray-200"
          }
        />
      ))}
    </div>
  );
};

export default RatingStars;
