

interface StatusItem {
  label: string;
  address: string;
  isCompleted: boolean;
}

interface Props {
  statuses: StatusItem[];
}

const OrderStatusTimeline = ({ statuses }: Props) => {
  return (
    <div className="space-y-4">
      {statuses.map((status, index) => (
        <div key={index} className="flex gap-3 ">
          {/* LEFT LINE */}
          <div className="flex flex-col items-center">
            <div
              className={`h-3 w-3 rounded-full ${
                status.isCompleted ? "bg-black" : "border border-gray-300"
              }`}
            />
            {index !== statuses.length - 1 && (
              <div className="h-10 w-px bg-gray-300" />
            )}
          </div>

          {/* CONTENT */}
          <div className="">
            <p className=" text-base font-semibold">{status.label}</p>
            <p className="mt-1 text-xs text-gray-400">
              {status.address}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderStatusTimeline;
