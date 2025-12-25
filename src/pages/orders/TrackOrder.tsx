import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import { PiBellBold } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";
import { X } from "lucide-react";
import OrderStatusTimeline from "../../components/orders/OrderStatusTimeline";
import DeliveryAgentCard from "../../components/orders/DeliveryAgentCard";

const TrackOrder = () => {
  const orderStatuses = [
    {
      label: "Packing",
      address: "2336 Jack Warren Rd, Delta Junction, Alaska",
      isCompleted: true,
    },
    {
      label: "Picked",
      address: "2417 Tongass Ave #111, Ketchikan, Alaska",
      isCompleted: true,
    },
    {
      label: "In Transit",
      address: "16 Rr 2, Ketchikan, Alaska 99901, USA",
      isCompleted: true,
    },
    {
      label: "Delivered",
      address: "925 S Chugach St #APT 10, Alaska 99645",
      isCompleted: false,
    },
  ];

  return (
    <PageLayout showBottomNav={false}>
      <PageHeader
        title="Track Order"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      {/* MAP PLACEHOLDER */}
      <div className="relative h-[35vh] w-full bg-gray-200">
        {/* Route */}
        <div className="absolute inset-0 flex items-center justify-center">
          <IoLocationOutline size={40} className="text-black" />
        </div>
      </div>

      {/* BOTTOM SHEET */}
      <div className="px-2 py-5 ">
        {/* HEADER */}
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold">Order Status</h3>
          <button>
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* STATUS TIMELINE */}
        <OrderStatusTimeline statuses={orderStatuses} />

        {/* DELIVERY AGENT */}
        <DeliveryAgentCard />
      </div>
    </PageLayout>
  );
};

export default TrackOrder;
