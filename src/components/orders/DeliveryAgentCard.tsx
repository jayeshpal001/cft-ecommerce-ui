import { FaPhoneAlt } from "react-icons/fa";

const DeliveryAgentCard = () => {
  return (
    <div className="mt-6 flex items-center justify-between  border-gray-200 border-t py-4 ">
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/100"
          alt="Delivery Agent"
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-medium">Jacob Jones</p>
          <p className="text-xs text-gray-400">Delivery Guy</p>
        </div>
      </div>

      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
        <FaPhoneAlt className="text-gray-700" />
      </button>
    </div>
  );
};

export default DeliveryAgentCard;
