import { useForm } from "react-hook-form";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import BackButton from "../../components/ui/BackButton";
import { useNavigate } from "react-router-dom";

interface OtpForm {
  otp: string[];
}

const VerifyOtp = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { submitCount },
  } = useForm<OtpForm>({
    defaultValues: {
      otp: ["", "", "", ""],
    },
  });

  const otpValues = watch("otp");

  // OTP REQUIRED CHECK
  const isOtpComplete = otpValues.every((digit) => digit !== "");

  const onSubmit = (data: OtpForm) => {
    if (!isOtpComplete) return;

    const otpCode = data.otp.join("");
    console.log("OTP CODE:", otpCode);

    navigate("/reset-password");
  };

  const handleChange = (
    value: string,
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!/^\d?$/.test(value)) return;

    setValue(`otp.${index}`, value);

    // Auto focus next
    if (value && index < 3) {
      const nextInput =
        e.target.nextElementSibling as HTMLInputElement;
      nextInput?.focus();
    }
  };

  return (
    <div className="relative h-screen overflow-hidden pt-6">
      <BackButton />

      <AuthLayout
        title="Enter 4 Digit Code"
        subtitle="Enter 4 digit code that you receive on your email (cody.fisher45@example.com)."
      >
        <div className="flex h-full w-full justify-center md:items-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="
              flex h-full w-full flex-col
              md:h-auto
              md:max-w-md
              md:rounded-2xl
              md:border
              md:border-gray-200
              md:bg-white
              md:p-8
            "
          >
            {/* OTP Inputs */}
            <div className="mt-6 flex justify-between gap-4">
              {otpValues.map((_, index) => (
                <input
                  key={index}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={otpValues[index]}
                  onChange={(e) =>
                    handleChange(e.target.value, index, e)
                  }
                  className={`
                    h-14 w-14 rounded-xl border text-center text-xl font-semibold
                    outline-none transition
                    ${
                      submitCount > 0 && !isOtpComplete
                        ? "border-red-500"
                        : "focus:border-black"
                    }
                  `}
                />
              ))}
            </div>

            {/* Error message */}
            {submitCount > 0 && !isOtpComplete && (
              <p className="mt-3 text-center text-sm text-red-500">
                OTP is required
              </p>
            )}

            {/* Resend */}
            <p className="mt-6 text-center text-sm text-gray-500">
              Email not received?{" "}
              <span className="cursor-pointer font-medium underline">
                Resend code
              </span>
            </p>

            {/* Button */}
            <div className="mt-auto pt-6">
              <Button
                type="submit"
                
              >
                Continue
              </Button>
            </div>
          </form>
        </div>
      </AuthLayout>
    </div>
  );
};

export default VerifyOtp;
