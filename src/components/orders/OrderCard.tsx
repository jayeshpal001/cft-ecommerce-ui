import Button from "../ui/Button";
import type { OrderItem } from "../../data/orders";
import { useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";

interface OrderCardProps {
  order: OrderItem;
  onReviewClick?: () => void;
}

const OrderCard = ({ order, onReviewClick }: OrderCardProps) => {
  const navigate = useNavigate();

  const isCompleted = order.status === "Completed";

  return (
    <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
      {/* IMAGE */}
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={order.product.image}
          alt={order.product.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col justify-between">
        {/* TOP */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              {order.product.title}
            </h3>
            <p className="text-xs text-gray-400">
              Size {order.size}
            </p>
          </div>

          {/* STATUS */}
          {isCompleted ? (
            <span className="rounded-md bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
              Completed
            </span>
          ) : (
            <span className="rounded-md bg-gray-200 px-2 py-0.5 text-xs text-gray-700">
              {order.status}
            </span>
          )}
        </div>

        {/* BOTTOM */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-900">
            $ {order.price.toLocaleString()}
          </p>

          {/* ACTION */}
          {isCompleted ? (
            order.rating ? (
              <div className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1 text-xs">
                <FaStar className="text-yellow-400" />
                {order.rating}/5
              </div>
            ) : (
              <Button
                variant="primary"
                fullWidth={false}
                className="h-8 px-3 text-xs"
                onClick={onReviewClick}
              >
                Leave Review
              </Button>
            )
          ) : (
            <Button
              variant="primary"
              fullWidth={false}
              className="h-8 px-3 text-xs"
              onClick={() => navigate("/track-orders")}
            >
              Track Order
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
