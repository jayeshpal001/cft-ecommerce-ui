import { Minus, Plus, Trash2 } from "lucide-react";

interface CartItemProps {
  item: {
    id: number;
    title: string;
    price: number;
    image: string;
    size: string;
    quantity: number;
  };
}

const CartItem = ({ item }: CartItemProps) => {
  return (
    <div className="flex gap-4 rounded-xl bg-white p-4 shadow-sm border border-[#E6E6E6]">
      <div  className="h-18 w-20 overflow-hidden rounded bg-gray-100">
        <img
          src={item.image}
          alt={item.title}
          className=" w-full rounded-lg object-cover scale-200"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <h3 className="text-sm font-semibold text-gray-900">
              {item.title}
            </h3>
            <button className="text-red-500 ">
              <Trash2 size={16} />
            </button>
          </div>
          <p className="text-xs text-gray-400">Size {item.size}</p>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-900">
            $ {item.price.toLocaleString()}
          </p>

          <div className="flex items-center gap-2">
            <button className="h-7 w-7 rounded-md border border-gray-300 flex items-center justify-center">
              <Minus size={14} />
            </button>

            <span className="text-sm font-medium">{item.quantity}</span>

            <button className="h-7 w-7 rounded-md border border-gray-300 flex items-center justify-center">
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
