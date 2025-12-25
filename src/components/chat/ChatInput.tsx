import { FiMic } from "react-icons/fi";
import { Image } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
}

const ChatInput = ({ onSend }: ChatInputProps) => {
  return (
    <div className="flex items-center gap-3 border-t border-gray-200 px-4 py-3">
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Write your message..."
          className="w-full rounded-xl border border-gray-300 px-4 py-3 pr-10 text-sm outline-none"
        />
        <Image
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
      </div>

      <button className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
        <FiMic size={20} />
      </button>
    </div>
  );
};

export default ChatInput;
