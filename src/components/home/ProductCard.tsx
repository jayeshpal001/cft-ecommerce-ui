import { type Product } from "../../data/products";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const navigate = useNavigate();

  const goToDetail = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div
      className="relative cursor-pointer rounded"
      onClick={goToDetail}
    >
      {/* Like button */}
      <button
        className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-lg bg-white shadow"
        onClick={(e) => e.stopPropagation()} // 🔑 IMPORTANT
      >
        <Heart
          size={16}
          className={
            product.isLiked
              ? "fill-red-500 text-red-500"
              : "text-gray-500"
          }
        />
      </button>

      {/* Product Image */}
      <div className="h-32 overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full scale-175"
        />
      </div>

      {/* Info */}
      <div className="mt-3 space-y-1">
        <p className="text-sm font-semibold text-primary">
          {product.title}
        </p>

        <div className="flex items-center gap-2 text-xs text-[#808080]">
          <span>$ {product.price.toLocaleString()}</span>

          {product.oldPrice && (
            <span className="font-medium text-red-500">
              -52%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
