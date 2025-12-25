import Button from "./Button";

type ToastVariant = "success" | "error" | "info";

interface ToastModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;

  confirmText?: string;
  onConfirm?: () => void;

  cancelText?: string;
  variant?: ToastVariant;
}

const variantStyles = {
  success: {
    bg: "bg-green-100",
    border: "border-green-600",
    text: "text-green-600",
    icon: "✓",
  },
  error: {
    bg: "bg-red-100",
    border: "border-red-500",
    text: "text-red-500",
    icon: "!",
  },
  info: {
    bg: "bg-blue-100",
    border: "border-blue-600",
    text: "text-blue-600",
    icon: "ℹ",
  },
};

const ToastModal = ({
  open,
  onClose,
  title,
  message,
  confirmText = "OK",
  cancelText,
  onConfirm,
  variant = "success",
}: ToastModalProps) => {
  if (!open) return null;

  const styles = variantStyles[variant];
  const isError = variant === "error";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
        {/* ICON */}
        <div
          className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-4 ${styles.bg} ${styles.border}`}
        >
          <span className={`text-3xl font-bold ${styles.text}`}>
            {styles.icon}
          </span>
        </div>

        {/* TITLE */}
        <h2 className="text-xl font-semibold text-black">
          {title}
        </h2>

        {/* MESSAGE */}
        <p className="mt-2 text-sm text-gray-500">
          {message}
        </p>

        {/* ACTIONS */}
        <div className="mt-6 space-y-3">
          {/* PRIMARY */}
          <Button
            fullWidth
            onClick={onConfirm || onClose}
            className={
              isError
                ? "bg-red-600 text-white hover:bg-red-700"
                : ""
            }
          >
            {confirmText}
          </Button>

          {/* SECONDARY */}
          {cancelText && (
            <Button
              fullWidth
              variant="secondary"
              onClick={onClose}
            >
              {cancelText}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ToastModal;
