import { useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import { PiBellBold } from "react-icons/pi";
import { ToggleRow } from "../../components/notifications/ToggleRow";

interface NotificationSetting {
  key: string;
  label: string;
  enabled: boolean;
}

const NotificationSettings = () => {
  const [settings, setSettings] = useState<NotificationSetting[]>([
    { key: "general", label: "General Notifications", enabled: true },
    { key: "sound", label: "Sound", enabled: true },
    { key: "vibrate", label: "Vibrate", enabled: false },
    { key: "offers", label: "Special Offers", enabled: true },
    { key: "promo", label: "Promo & Discounts", enabled: false },
    { key: "payments", label: "Payments", enabled: false },
    { key: "cashback", label: "Cashback", enabled: true },
    { key: "updates", label: "App Updates", enabled: false },
    { key: "newService", label: "New Service Available", enabled: true },
    { key: "tips", label: "New Tips Available", enabled: false },
  ]);

  const toggleSetting = (key: string) => {
    setSettings(prev =>
      prev.map(item =>
        item.key === key
          ? { ...item, enabled: !item.enabled }
          : item
      )
    );
  };

  return (
    <PageLayout>
      <PageHeader
        title="Notifications"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <div className="divide-y divide-gray-200">
        {settings.map(setting => (
          <ToggleRow
            key={setting.key}
            label={setting.label}
            enabled={setting.enabled}
            onToggle={() => toggleSetting(setting.key)}
          />
        ))}
      </div>
    </PageLayout>
  );
};

export default NotificationSettings;
