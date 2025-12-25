import type { ChatMessage } from "../../data/customerService";

interface ChatBubbleProps {
  message: ChatMessage;
}

const ChatBubble = ({ message }: ChatBubbleProps) => {
  const isUser = message.sender === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div className="max-w-[75%]">
        <div
          className={`rounded-xl px-4 py-3 text-sm ${
            isUser
              ? "bg-black text-white"
              : "bg-gray-200 text-gray-900"
          }`}
        >
          {message.text}
        </div>

        {message.time && (
          <p
            className={`mt-1 text-xs text-gray-400 ${
              isUser ? "text-right" : "text-left"
            }`}
          >
            {message.time}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;
