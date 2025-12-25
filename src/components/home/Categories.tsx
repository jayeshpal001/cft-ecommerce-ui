const categories = ["All", "Tshirts", "Jeans", "Shoes", "Hoodies", "Jackets"];

const Categories = () => {
  return (
    <div className="flex gap-1 overflow-x-auto no-scrollbar w-full  pb-2 ">
      {categories.map((cat, index) => (
        <button
          key={cat}
          className={`rounded-full px-4 py-1 font-medium transition
            ${
              index === 1
                ? "bg-black text-white"
                : "border border-gray-200 bg-white text-gray-600"
            }
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Categories;
