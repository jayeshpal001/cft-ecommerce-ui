import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import BottomNav from "../../components/layout/BottomNav";
import ProductCard from "../../components/home/ProductCard";
import { products } from "../../data/products";
import { PiBellBold } from "react-icons/pi";

const SavedItems = () => {
  const likedProducts = products.filter(
    (product) => product.isLiked
  );

  return (
    <PageLayout>
      <PageHeader
        title="Saved Items"
        rightIcon={<PiBellBold className="text-xl text-gray-600" />}
      />

      <div className="px-4 pt-4 pb-24">
        {likedProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {likedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="mb-4 text-4xl text-gray-300">♡</div>
            <p className="text-sm font-semibold text-gray-700">
              No Saved Items!
            </p>
            <p className="mt-1 text-xs text-gray-400">
              You haven’t saved any items yet.
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </PageLayout>
  );
};

export default SavedItems;
