import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import BackButton from "../../components/ui/BackButton";
import ToastModal from "../../components/ui/ToastModal";

interface ResetForm {
  password: string;
  confirmPassword: string;
}

const ResetPassword = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, submitCount, touchedFields },
  } = useForm<ResetForm>({
    mode: "onChange",
  });

  const onSubmit = () => {
    // API call success ke baad
    setShowSuccess(true);
  };

  const showError = (field: keyof ResetForm) =>
    submitCount > 0 ? errors[field] : undefined;

  const showSuccessField = (field: keyof ResetForm) =>
    !!touchedFields[field] &&
    !!watch(field) &&
    !errors[field];

  return (
    <div className="relative h-screen overflow-hidden pt-6">
      <BackButton />

      <AuthLayout
        title="Reset Password"
        subtitle="Set the new password for your account so you can login and access all the features."
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col"
        >
          <div className="space-y-4">
            <Input
              label="Password"
              isPassword
              placeholder="********"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters required",
                },
              })}
              error={showError("password")}
              isSuccess={showSuccessField("password")}
            />

            <Input
              label="Confirm Password"
              isPassword
              placeholder="********"
              {...register("confirmPassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === watch("password") ||
                  "Passwords do not match",
              })}
              error={showError("confirmPassword")}
              isSuccess={showSuccessField("confirmPassword")}
            />
          </div>

          <div className="mt-auto pt-6">
            <Button type="submit">Continue</Button>
          </div>
        </form>
      </AuthLayout>

    
      <ToastModal
        open={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Password Changed!"
        message="You can now login using your new password."
        confirmText="Login"
        variant="success"
        onConfirm={() => {
          setShowSuccess(false);
          navigate("/login");
        }}
      />
    </div>
  );
};

export default ResetPassword;
