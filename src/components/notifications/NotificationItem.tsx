import {
  Tag,
  Wallet,
  MapPin,
  CreditCard,
  User,
} from "lucide-react";
import type { NotificationItem as Item } from "../../data/notifications";

const iconMap = {
  discount: <Tag size={18} />,
  wallet: <Wallet size={18} />,
  service: <MapPin size={18} />,
  card: <CreditCard size={18} />,
  account: <User size={18} />,
};

const NotificationItem = ({ item }: { item: Item }) => {
  return (
    <div className="flex gap-3 py-4">
      <div className="mt-1 text-gray-700">
        {iconMap[item.icon]}
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium">{item.title}</p>
        <p className="mt-1 text-xs text-gray-500">
          {item.description}
        </p>
      </div>
     
    </div>
  );
};

export default NotificationItem;
