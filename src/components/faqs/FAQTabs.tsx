import {type FAQCategory } from "../../data/faqs";

const tabs: FAQCategory[] = [
  "General",
  "Account",
  "Service",
  "Payment",
];

interface FAQTabsProps {
  active: FAQCategory;
  onChange: (tab: FAQCategory) => void;
}

const FAQTabs = ({ active, onChange }: FAQTabsProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto py-3 no-scrollbar">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`rounded-full px-4 py-2 text-sm whitespace-nowrap ${
            active === tab
              ? "bg-black text-white"
              : "border border-gray-300 text-gray-600"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default FAQTabs;
