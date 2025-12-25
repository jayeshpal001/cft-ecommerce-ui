import { useForm } from "react-hook-form";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import BackButton from "../../components/ui/BackButton";
import { useNavigate } from "react-router-dom";

interface ForgotForm {
  email: string;
}

const ForgotPassword = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, submitCount },
    watch,
  } = useForm<ForgotForm>({
    mode: "onChange",
  });

  const onSubmit = (data: ForgotForm) => {
    navigate("/verify-otp");
    console.log("FORGOT PASSWORD EMAIL:", data);
  };

  const showError = (field: keyof ForgotForm) =>
    submitCount > 0 ? errors[field] : undefined;

  const showSuccess = (field: keyof ForgotForm) =>
    !!touchedFields[field] && !!watch(field) && !errors[field];

  return (
    <div className="relative h-screen overflow-hidden pt-6">
      {/* Back Arrow */}
      <BackButton />

      <AuthLayout
        title="Forgot password"
        subtitle="Enter your email for the verification process. We will send 4 digits code to your email."
      >
        <div
          className="
            flex h-full w-full
            items-start
            justify-center
            md:items-center
          "
        >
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
            {/* Input */}
            <div className="space-y-4">
              <Input
                label="Email"
                placeholder="Enter your email address"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Please enter valid email address",
                  },
                })}
                error={showError("email")}
                isSuccess={showSuccess("email")}
              />
            </div>

            {/* Button */}
            <div className="mt-auto pt-6">
              <Button type="submit">Send Code</Button>
            </div>
          </form>
        </div>
      </AuthLayout>
    </div>
  );
};

export default ForgotPassword;
