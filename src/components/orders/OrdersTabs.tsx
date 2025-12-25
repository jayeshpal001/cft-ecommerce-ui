interface OrdersTabsProps {
  activeTab: "ongoing" | "completed";
  onChange: (tab: "ongoing" | "completed") => void;
}

const OrdersTabs = ({ activeTab, onChange }: OrdersTabsProps) => {
  return (
    <div className="px-4 py-4">
      <div className="flex rounded-xl bg-gray-100 p-1">
        <button
          onClick={() => onChange("ongoing")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium ${
            activeTab === "ongoing"
              ? "bg-white text-black shadow-sm"
              : "text-gray-400"
          }`}
        >
          Ongoing
        </button>

        <button
          onClick={() => onChange("completed")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium ${
            activeTab === "completed"
              ? "bg-white text-black shadow-sm"
              : "text-gray-400"
          }`}
        >
          Completed
        </button>
      </div>
    </div>
  );
};

export default OrdersTabs;
