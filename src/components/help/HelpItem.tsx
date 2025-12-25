

interface HelpItemProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}


const HelpItem = ({
  icon,
  label,
  onClick,
}: HelpItemProps) => {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-xl border border-gray-200 px-4 py-4 text-left"
    >
      <div className="flex items-center gap-3">
        <span className="text-gray-900 ">
          {icon}
        </span>
        <span className="text-base font-medium ">
          {label}
        </span>
      </div>

    </button>
  );
};

export default HelpItem;
