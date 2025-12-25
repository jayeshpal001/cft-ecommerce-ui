import { useState } from "react";
import { useForm } from "react-hook-form";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import ToastModal from "../../components/ui/ToastModal";

import { PiBellBold } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";
import { X } from "lucide-react";
import type { FieldError } from "react-hook-form";
import { useNavigate } from "react-router-dom";

interface AddressForm {
  nickname: string;
  fullAddress: string;
  isDefault: boolean;
}

const NewAddress = () => {
  const navigate = useNavigate(); 
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, touchedFields, submitCount },
  } = useForm<AddressForm>({
    mode: "onChange",
    defaultValues: {
      isDefault: false,
    },
  });

  const onSubmit = (data: AddressForm) => {
    console.log("NEW ADDRESS DATA ", data);

    // ✅ API success ke baad
    setShowSuccessToast(true);
  };

  /** Same helpers */
  const showError = (
    field: keyof AddressForm
  ): FieldError | undefined =>
    submitCount > 0 ? errors[field] : undefined;

  const showSuccess = (field: keyof AddressForm): boolean =>
    !!touchedFields[field] &&
    !!watch(field) &&
    !errors[field];

  return (
    <PageLayout showBottomNav={false}>
      <PageHeader
        title="New Address"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      {/* MAP PLACEHOLDER */}
      <div className="relative h-[35vh] w-full bg-gray-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black">
            <IoLocationOutline size={22} className="text-white" />
          </div>
        </div>
      </div>

      {/* BOTTOM SHEET */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-t-2xl py-5"
      >
        {/* HEADER */}
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#1A1A1A]">
            Address
          </h3>
          <button type="button">
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        <hr className="mb-3 text-gray-200" />

        <div className="space-y-4">
          {/* ADDRESS NICKNAME */}
          <div className="space-y-1">
            <label className="text-sm font-medium">
              Address Nickname
            </label>
            <select
              {...register("nickname", {
                required: "Address nickname is required",
              })}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${
                showError("nickname")
                  ? "border-red-400"
                  : showSuccess("nickname")
                  ? "border-green-500"
                  : "border-gray-300"
              }`}
            >
              <option value="">Choose one</option>
              <option value="Home">Home</option>
              <option value="Office">Office</option>
              <option value="Apartment">Apartment</option>
            </select>

            {showError("nickname") && (
              <p className="text-xs text-red-500">
                {errors.nickname?.message}
              </p>
            )}
          </div>

          {/* FULL ADDRESS */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Full Address
            </label>
            <textarea
              rows={1}
              placeholder="Enter your full address..."
              {...register("fullAddress", {
                required: "Full address is required",
                minLength: {
                  value: 10,
                  message: "Address must be at least 10 characters",
                },
              })}
              className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none ${
                showError("fullAddress")
                  ? "border-red-400"
                  : showSuccess("fullAddress")
                  ? "border-green-500"
                  : "border-gray-300"
              }`}
            />

            {showError("fullAddress") && (
              <p className="text-xs text-red-500">
                {errors.fullAddress?.message}
              </p>
            )}
          </div>

          {/* DEFAULT ADDRESS */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="default"
              {...register("isDefault")}
              className="h-4 w-4 rounded border-gray-300"
            />
            <label
              htmlFor="default"
              className="text-sm text-gray-600"
            >
              Make this as a default address
            </label>
          </div>

          {/* ADD BUTTON */}
          <Button
            type="submit"
            fullWidth
            className={!isValid ? "bg-gray-300 text-gray-500" : ""}
          >
            Add
          </Button>
        </div>
      </form>

      {/*  REUSABLE SUCCESS TOAST */}
      <ToastModal
        open={showSuccessToast}
        onClose={() => setShowSuccessToast(false)}
        title="Congratulations!"
        message="Your new address has been added."
        confirmText="Thanks"
        variant="success"
        onConfirm={() => navigate("/address")}
      />
    </PageLayout>
  );
};

export default NewAddress;
