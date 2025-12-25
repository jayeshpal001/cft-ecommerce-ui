import { useState } from "react";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-xl border border-gray-200 p-4"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-900">
          {question}
        </h3>

        {open ? (
          <IoChevronUp className="text-gray-600" />
        ) : (
          <IoChevronDown className="text-gray-600" />
        )}
      </div>

      {open && (
        <p className="mt-3 text-sm text-gray-500">
          {answer}
        </p>
      )}
    </div>
  );
};

export default FAQItem;
