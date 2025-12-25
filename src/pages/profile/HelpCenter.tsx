import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import { PiBellBold } from "react-icons/pi";
import HelpItem from "../../components/help/HelpItem";
import {
  helpCenterItems,
  type HelpActionType,
} from "../../data/helpCenter";

import { FiHeadphones, FiGlobe } from "react-icons/fi";
import {
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const getIcon = (type: HelpActionType) => {
  switch (type) {
    case "CUSTOMER_SERVICE":
      return <FiHeadphones size={18} />;
    case "WHATSAPP":
      return <FaWhatsapp size={18} />;
    case "WEBSITE":
      return <FiGlobe size={18} />;
    case "FACEBOOK":
      return <FaFacebook size={18} />;
    case "TWITTER":
      return <FaTwitter size={18} />;
    case "INSTAGRAM":
      return <FaInstagram size={18} />;
    default:
      return null;
  }
};

const HelpCenter = () => {
  const navigate = useNavigate(); 
  const handleAction = (type: HelpActionType) => {
    switch (type) {
      case "CUSTOMER_SERVICE":
        navigate("/customer-service");
        break;
      case "WHATSAPP":
        window.open("https://wa.me/1234567890", "_blank");
        break;
      case "WEBSITE":
        window.open("https://example.com", "_blank");
        break;
      case "FACEBOOK":
        window.open("https://facebook.com", "_blank");
        break;
      case "TWITTER":
        window.open("https://twitter.com", "_blank");
        break;
      case "INSTAGRAM":
        window.open("https://instagram.com", "_blank");
        break;
    }
  };

  return (
    <PageLayout>
      <PageHeader
        title="Help Center"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <div className="flex flex-col gap-3 py-6">
        {helpCenterItems.map((item) => (
          <HelpItem
            key={item.id}
            label={item.label}
            icon={getIcon(item.actionType)}
            onClick={() => handleAction(item.actionType)}
          />
        ))}
      </div>
    </PageLayout>
  );
};

export default HelpCenter;
