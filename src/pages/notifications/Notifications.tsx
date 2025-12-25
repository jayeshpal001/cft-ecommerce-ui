import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import NotificationItem from "../../components/notifications/NotificationItem";
import { notifications } from "../../data/notifications";
import { PiBellBold } from "react-icons/pi";
import { Bell } from "lucide-react";

const Notifications = () => {
  const today = notifications.filter(n => n.date === "today");
  const yesterday = notifications.filter(n => n.date === "yesterday");
  const older = notifications.filter(n => n.date === "older");

  const hasNotifications =
    today.length > 0 || yesterday.length > 0 || older.length > 0;

  return (
    <PageLayout>
      <PageHeader
        title="Notifications"
        rightIcon={<PiBellBold className="text-xl text-gray-600" />}
      />

      <hr className="text-gray-200" />

      {/*  EMPTY STATE */}
      {!hasNotifications && (
        <div className="flex flex-col items-center justify-center pt-35 px-10 text-center">
          <Bell size={56} className="mb-4 text-gray-300" />
          <h2 className="text-base font-semibold text-gray-900">
            You haven’t gotten any notifications yet!
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            We’ll alert you when something cool happens.
          </p>
        </div>
      )}
      {/*  NOTIFICATIONS LIST */}
      {hasNotifications && (
        <div className="divide-y divide-gray-200">
          {/* Today */}
          {today.length > 0 && (
            <section className="py-4">
              <p className="mb-3 text-sm font-semibold text-[#1A1A1A]">
                Today
              </p>
              <div className="space-y-4">
                {today.map(item => (
                  <NotificationItem key={item.id} item={item} />
                ))}
              </div>
            </section>
          )}

          {/* Yesterday */}
          {yesterday.length > 0 && (
            <section className="py-4">
              <p className="mb-3 text-sm font-semibold text-[#1A1A1A]">
                Yesterday
              </p>
              <div className="space-y-4">
                {yesterday.map(item => (
                  <NotificationItem key={item.id} item={item} />
                ))}
              </div>
            </section>
          )}

          {/* Older */}
          {older.length > 0 && (
            <section className="py-4">
              <p className="mb-3 text-sm font-semibold text-[#1A1A1A]">
                June 7, 2023
              </p>
              <div className="space-y-4">
                {older.map(item => (
                  <NotificationItem key={item.id} item={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </PageLayout>
  );
};

export default Notifications;
