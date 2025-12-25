import { useState, useMemo } from "react";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import BottomNav from "../../components/layout/BottomNav";
import { PiBellBold } from "react-icons/pi";
import { IoCloseCircleOutline } from "react-icons/io5";
import { GoArrowUpRight } from "react-icons/go";
import SearchBar from "../../components/home/SearchBar";
import { products } from "../../data/products";
import { BiSearch } from "react-icons/bi";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "Jeans",
    "Casual clothes",
    "Hoodie",
    "Nike shoes black",
    "V-neck tshirt",
    "Winter clothes",
  ]);

  const isSearching = searchQuery.trim().length > 0;

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const removeSearch = (value: string) => {
    setRecentSearches((prev) => prev.filter((item) => item !== value));
  };

  const clearAll = () => {
    setRecentSearches([]);
  };

  return (
    <PageLayout>
      {/* Header */}
      <PageHeader
        title="Search"
        rightIcon={<PiBellBold className="text-xl text-gray-600" />}
      />

      {/* Search Bar */}
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* ===== ACTIVE SEARCH RESULT ===== */}
      {isSearching ? (
        <div className="px-2 ">
          {filteredProducts.length > 0 ? (
            <div className="divide-y divide-[#E6E6E6]">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between py-5"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="h-12 w-15 overflow-hidden rounded-2xl">
                      <img
                        src={product.image}
                        alt={product.title}
                        className=" w-full  scale-200"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-black">
                        {product.title}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="text-[#808080]">
                          $ {product.price.toLocaleString()}
                        </span>

                        {product.oldPrice && (
                          <span className="text-red-500">
                            -
                            {Math.round(
                              ((product.oldPrice - product.price) /
                                product.oldPrice) *
                                100
                            )}
                            %
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <GoArrowUpRight className="text-black font-extrabold text-2xl" />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              {/* Icon */}
              <div className="mb-4 flex  items-center justify-center "> 
                <BiSearch className="text-7xl text-gray-400 " />
              </div>

              {/* Title */}
              <p className="text-xl font-semibold text-black">
                No Results Found!
              </p>

              {/* Subtitle */}
              <p className="mt-1 text-base text-gray-400 ">
                Try a similar word or something more general.
              </p>
            </div>
          )}
        </div>
      ) : (
        /* ===== RECENT SEARCHES ===== */
        <div className="pt-5 px-2 pb-24">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-black">
              Recent Searches
            </h3>

            {recentSearches.length > 0 && (
              <button
                onClick={clearAll}
                className="text-xs font-medium text-gray-500 underline"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="divide-y divide-[#E6E6E6]">
            {recentSearches.length > 0 ? (
              recentSearches.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between py-3"
                >
                  <span className="text-sm text-gray-700">{item}</span>

                  <button
                    onClick={() => removeSearch(item)}
                    className="text-gray-400"
                  >
                    <IoCloseCircleOutline size={20} />
                  </button>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-sm font-bold text-gray-400">
                No recent searches
              </div>
            )}
          </div>
        </div>
      )}

      <BottomNav />
    </PageLayout>
  );
};

export default Search;
