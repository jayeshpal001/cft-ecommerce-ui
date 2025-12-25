import { PiBellBold, PiSlidersBold } from "react-icons/pi";

import Categories from "../../components/home/Categories";
import BottomNav from "../../components/layout/BottomNav";
import { products } from "../../data/products";
import ProductCard from "../../components/home/ProductCard";
import SearchBar from "../../components/home/SearchBar";
import { useEffect, useState } from "react";
import NotificationToast from "../../components/ui/NotificationToast";
import { Link } from "react-router-dom";
import FilterSheet from "../../components/filters/FilterSheet";

const Home = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    const alreadyAsked = localStorage.getItem("notification-permission");
    if (!alreadyAsked) {
      setTimeout(() => {
        setShowNotification(true);
      }, 600);
    }
  }, []);

  const handleAllow = () => {
    localStorage.setItem("notification-permission", "granted");
    setShowNotification(false);
  };

  const handleClose = () => {
    localStorage.setItem("notification-permission", "denied");
    setShowNotification(false);
  };
  return (
    <>
      <div className="min-h-screen bg-[#f6f6f6] pb-20">
        <div className="mx-auto max-w-md px-4 pt-6">
          <div className="flex flex-col justify-center items-center">
            <div className="mb-4 flex items-center justify-between w-full">
              <h1 className="text-2xl font-semibold">Discover</h1>
              <Link to="/notification">
                {" "}
                <PiBellBold className="text-xl" />
              </Link>
            </div>

            {/* Search Bar */}
            <div className=" justify-between  flex items-center gap-3 w-full">
              <SearchBar />
              <button
                className="rounded-xl bg-black p-3 text-white mb-4"
                onClick={() => setOpenFilter(true)}
              >
                <PiSlidersBold className="text-lg" />
              </button>
            </div>
          </div>
          {/* Header */}

          {/* Categories */}
          <Categories />

          {/* Product Grid */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
      {/* Notification Toast */}
      <NotificationToast
        open={showNotification}
        onAllow={handleAllow}
        onClose={handleClose}
      />
      <FilterSheet open={openFilter} onClose={() => setOpenFilter(false)} />
    </>
  );
};

export default Home;
