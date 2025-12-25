import { Link, useParams } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import { products } from "../../data/products";
import { Heart, Star } from "lucide-react";
import { useState } from "react";
import Button from "../../components/ui/Button";
import { ShoppingBag } from "lucide-react";
import { PiBellBold } from "react-icons/pi";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [liked, setLiked] = useState(product?.isLiked ?? false);

  if (!product) {
    return <div className="p-6 text-center">Product not found</div>;
  }

  return (
    <PageLayout showBottomNav={false}>
      {/* Header */}
      <PageHeader title="Details"  rightIcon={<PiBellBold className="text-xl text-gray-600" />} />

      {/* Image */}
      <div className="relative">
        <div className="h-70 overflow-hidden rounded bg-[#F3F3F3]">
          <img
            src={product.image}
            alt={product.title}
            className="w-full object-cover scale-175"
          />
        </div>

        {/* Like */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute right-6 top-6 rounded-xl bg-white p-2 shadow"
        >
          <Heart
            size={18}
            className={liked ? "fill-red-500 text-red-500" : "text-black"}
          />
        </button>
      </div>

      {/* Info */}
      <div className=" pt-4 space-y-3 pb-32">
        <h2 className="text-lg font-semibold">{product.title}</h2>

        {/* Rating */}
        <div className="flex items-center gap-2 text-sm ">
            
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <Link to="/review" >
          <span className="underline ">{product.rating}/5</span>
          <span className="text-gray-500">
            {" "}
            ({product.reviewsCount} reviews)
          </span>
          </Link>
        </div>
        

        {/* Description */}
        <p className="text-sm text-gray-500">{product.description}</p>

        {/* Sizes */}
        <div>
          <p className="mb-2 text-lg font-semibold">Choose size</p>
          <div className="flex gap-3">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`h-9 w-9 rounded-lg border text-sm font-medium
                  ${
                    selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-gray-300 text-gray-700"
                  }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA (ONLY price + add to cart) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-300">
        <div className="mx-auto flex max-w-md items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="text-xs text-gray-500">Price</p>
            <p className="text-lg font-semibold">
              ${product.price.toLocaleString()}
            </p>
          </div>

          <Button
            disabled={!selectedSize}
            iconLeft={<ShoppingBag size={20} />}
            className={!selectedSize ? "bg-gray-300 text-gray-500" : ""}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </PageLayout>
  );
};

export default ProductDetail;
