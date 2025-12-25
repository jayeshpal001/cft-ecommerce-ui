import { FaSearch } from "react-icons/fa";
import { PiMicrophoneBold } from "react-icons/pi";

interface Props {
  value?: string;
  placeholder?: string;   
  onChange?: (value: string) => void;
}

const SearchBar = ({ value, onChange, placeholder }: Props) => {
  return (
    <div className="mb-4 w-full ">
      <div className="flex items-center gap-2 rounded-xl border border-[#E6E6E6] bg-white px-3 py-3">
        <FaSearch className="text-gray-400" />

        <input
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="flex-1 text-sm outline-none placeholder:text-gray-400"
        />

        <PiMicrophoneBold className="text-gray-400 text-lg" />
      </div>
    </div>
  );
};

export default SearchBar;
