import { useEffect } from "react";

interface Props {
  open: boolean;
  onAllow: () => void;
  onClose: () => void;
}

const NotificationToast = ({ open, onAllow, onClose }: Props) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/20  transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-[70%] max-w-xs rounded-2xl bg-white/70 p-3 text-center shadow-xl animate-scaleIn backdrop-blur">
        <h3 className="text-sm font-semibold">
          "App" Would Like To Send You Notifications
        </h3>

        <p className="mt-2 text-xs ">
          Notifications may include alerts, sounds, and icon badges.
          These can be configured in Settings.
        </p>

        <div className="mt-4 flex border-t border-[#3C3C435C] text-sm">
          <button
            onClick={onClose}
            className="w-1/2 py-2 text-blue-500"
          >
            Don’t Allow
          </button>

          <button
            onClick={onAllow}
            className="w-1/2 border-l border-[#3C3C435C] py-2 font-semibold text-blue-500"
          >
            Allow
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationToast;
