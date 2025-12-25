import { useState } from "react";
import { useForm } from "react-hook-form";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import ToastModal from "../../components/ui/ToastModal";

import { PiBellBold } from "react-icons/pi";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import type { FieldError } from "react-hook-form";
import { useNavigate } from "react-router-dom";

interface NewCardForm {
  cardNumber: string;
  expiryDate: string;
  cvc: string;
}

const NewCard = () => {
    const navigate = useNavigate(); 
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, touchedFields, submitCount },
  } = useForm<NewCardForm>({
    mode: "onChange",
  });

  const onSubmit = (data: NewCardForm) => {
    console.log("NEW CARD DATA ", data);

    //  API success ke baad
    setShowSuccessToast(true);
  };

  const showError = (field: keyof NewCardForm): FieldError | undefined =>
    submitCount > 0 ? errors[field] : undefined;

  const showSuccess = (field: keyof NewCardForm): boolean =>
    !!touchedFields[field] && !!watch(field) && !errors[field];

  return (
    <PageLayout showBottomNav={false}>
      <PageHeader
        title="New Card"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6 py-6"
      >
        {/* TITLE */}
        <h3 className="text-sm font-semibold text-[#1A1A1A]">
          Add Debit or Credit Card
        </h3>

        {/* CARD NUMBER */}
        <div className="space-y-1">
          <label className="text-sm font-medium">Card number</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Enter your card number"
            {...register("cardNumber", {
              required: "Card number is required",
              minLength: { value: 16, message: "Card number must be 16 digits" },
              maxLength: { value: 16, message: "Card number must be 16 digits" },
              pattern: {
                value: /^\d{16}$/,
                message: "Enter a valid 16-digit card number",
              },
              onChange: (e) => {
                e.target.value = e.target.value.replace(/\D/g, "");
              },
            })}
            className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${
              showError("cardNumber")
                ? "border-red-400"
                : showSuccess("cardNumber")
                ? "border-green-500"
                : "border-gray-300"
            }`}
          />
          {showError("cardNumber") && (
            <p className="text-xs text-red-500">
              {errors.cardNumber?.message}
            </p>
          )}
        </div>

        {/* EXPIRY + CVC */}
        <div className="flex gap-4">
          {/* EXPIRY */}
          <div className="flex-1 space-y-1">
            <label className="text-sm font-medium">Expiry Date</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="MM/YY"
              {...register("expiryDate", {
                required: "Expiry date is required",
                pattern: {
                  value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                  message: "Use MM/YY format",
                },
                onChange: (e) => {
                  let value = e.target.value.replace(/\D/g, "");
                  if (value.length >= 3) {
                    value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
                  }
                  e.target.value = value;
                },
              })}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${
                showError("expiryDate")
                  ? "border-red-400"
                  : showSuccess("expiryDate")
                  ? "border-green-500"
                  : "border-gray-300"
              }`}
            />
            {showError("expiryDate") && (
              <p className="text-xs text-red-500">
                {errors.expiryDate?.message}
              </p>
            )}
          </div>

          {/* CVC */}
          <div className="flex-1 space-y-1">
            <label className="text-sm font-medium">Security Code</label>

            <div className="relative">
              <input
                type="password"
                inputMode="numeric"
                placeholder="CVC"
                {...register("cvc", {
                  required: "CVC is required",
                  minLength: { value: 3, message: "CVC must be at least 3 digits" },
                  maxLength: { value: 4, message: "CVC can be max 4 digits" },
                  pattern: {
                    value: /^\d{3,4}$/,
                    message: "Enter valid CVC",
                  },
                  onChange: (e) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 pr-10 text-sm outline-none ${
                  showError("cvc")
                    ? "border-red-400"
                    : showSuccess("cvc")
                    ? "border-green-500"
                    : "border-gray-300"
                }`}
              />

              <AiOutlineQuestionCircle
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                title="3 or 4 digit code on back of your card"
              />
            </div>

            {showError("cvc") && (
              <p className="text-xs text-red-500">
                {errors.cvc?.message}
              </p>
            )}
          </div>
        </div>

        {/* ADD CARD BUTTON */}
        <Button
          type="submit"
          fullWidth
          className={!isValid ? "bg-gray-300 text-gray-500" : ""}
        >
          Add Card
        </Button>
      </form>

      {/* SUCCESS TOAST */}
      <ToastModal
        open={showSuccessToast}
        onClose={() => setShowSuccessToast(false)}
        title="Congratulations!"
        message="Your new card has been added."
        confirmText="Thanks"
        variant="success"
        onConfirm={() => navigate("/checkout")}
      />
    </PageLayout>
  );
};

export default NewCard;
