import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import ChatBubble from "../../components/chat/ChatBubble";
import ChatInput from "../../components/chat/ChatInput";
import { Phone } from "lucide-react";

import {
  customerServiceMessages,
} from "../../data/customerService";

const CustomerService = () => {
  return (
    <PageLayout showBottomNav={false}>
      <PageHeader
        title="Customer Service"
        rightIcon={<Phone size={18} className="text-black" />}
      />

      <hr className="text-gray-200" />

      {/* CHAT BODY */}
      <div className="flex flex-1 flex-col gap-4 px-4 py-4 overflow-y-auto">
        <div className="mx-auto rounded-full bg-gray-100 px-3 py-1 text-sm font-medium">
          Today
        </div>

        {customerServiceMessages.map(msg => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
      </div>

      {/* CHAT INPUT */}
      <ChatInput onSend={(msg) => console.log(msg)} />
    </PageLayout>
  );
};

export default CustomerService;
