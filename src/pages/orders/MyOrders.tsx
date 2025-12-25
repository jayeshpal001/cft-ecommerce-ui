import { useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import { PiBellBold } from "react-icons/pi";
import OrdersTabs from "../../components/orders/OrdersTabs";
import OrderCard from "../../components/orders/OrderCard";
import ReviewModal from "../../components/orders/ReviewModal";
import {
  ongoingOrders,
  completedOrders,
} from "../../data/orders";
import { HiOutlineCube } from "react-icons/hi";

const MyOrders = () => {
  const [tab, setTab] = useState<"ongoing" | "completed">("ongoing");
  const [reviewOpen, setReviewOpen] = useState(false);

  const hasOngoingOrders = ongoingOrders.length > 0;
  const hasCompletedOrders = completedOrders.length > 0;

  return (
    <PageLayout showBottomNav={!reviewOpen}>
      <PageHeader
        title="My Orders"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <OrdersTabs activeTab={tab} onChange={setTab} />

      <div className="flex flex-col gap-4 pb-6">
        {/* ONGOING */}
        {tab === "ongoing" &&
          (hasOngoingOrders ? (
            ongoingOrders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))
          ) : (
            <EmptyState
              title="No Ongoing Orders!"
              description="You don’t have any ongoing orders at this time."
            />
          ))}

        {/* COMPLETED */}
        {tab === "completed" &&
          (hasCompletedOrders ? (
            completedOrders.map(order => (
              <OrderCard
                key={order.id}
                order={order}
                onReviewClick={() => setReviewOpen(true)}
              />
            ))
          ) : (
            <EmptyState
              title="No Completed Orders!"
              description="You haven’t completed any orders yet."
            />
          ))}
      </div>

      {/* REVIEW MODAL */}

        <ReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        onSubmit={(rating, review) => {
          console.log("REVIEW SUBMITTED 👉", { rating, review });
        }}
      />
 
      
    </PageLayout>
  );
};

export default MyOrders;

/* ---------------- EMPTY STATE ---------------- */

const EmptyState = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="flex flex-col items-center justify-center py-32 text-center">
    <HiOutlineCube size={60} className="mb-4 text-gray-300" />
    <h3 className="text-lg font-semibold text-gray-900">
      {title}
    </h3>
    <p className="mt-1 px-6 text-base text-gray-400">
      {description}
    </p>
  </div>
);
