import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";

interface FilterSheetProps {
  open: boolean;
  onClose: () => void;
}

const FilterSheet = ({ open, onClose }: FilterSheetProps) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/30"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Bottom Sheet */}
          <motion.div
            className="
              fixed bottom-0 left-0 right-0 z-50
              rounded-t-3xl bg-white px-4 pt-4 pb-6
              max-w-md mx-auto
            "
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={onClose}>
                <IoClose size={22} />
              </button>
            </div>

            <hr className="my-4 text-gray-300" />

            {/* Sort By */}
            <div>
              <p className="mb-3 text-sm font-semibold">Sort By</p>

              <div className="flex gap-2 overflow-x-auto no-scrollbar ">
                {[
                  "Relevance",
                  "Price: Low - High",
                  "Price: High - Low",
                  "Newest First",
                  "Rating",
                ].map((item, index) => (
                  <button
                    key={index}
                    className={`
          shrink-0 rounded-full border  px-4 py-2 text-sm whitespace-nowrap
          ${
            item === "Relevance"
              ? "bg-black text-white"
              : "border-gray-300 text-gray-600"
          }
        `}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <hr className="my-5 text-gray-300" />

            {/* Price */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold">Price</p>
                <p className="text-sm text-gray-400">$ 0 - $ 19</p>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                className="w-full accent-black"
              />
            </div>

            <hr className="my-5 text-gray-300" />

            {/* Size */}
            <div className="flex items-center justify-between">
              <p className=" text-sm font-semibold">Size</p>

              <select className="text-sm outline-none text-gray-500">
                <option>L</option>
                <option>M</option>
                <option>S</option>
              </select>
            </div>

            {/* Apply Button */}
            <button
              className="
                mt-6 w-full rounded-xl bg-black py-4
                text-white font-semibold
              "
              onClick={onClose}
            >
              Apply Filters
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FilterSheet;
