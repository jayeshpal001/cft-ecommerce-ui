import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import googleIcon from "../../assets/icons/google-Icon.png";
import facebookIcon from "../../assets/icons/facebook-Icon.png";
import type { FieldError } from "react-hook-form";

interface SignupForm {
  name: string;
  email: string;
  password: string;
}

const Signup = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, touchedFields, submitCount },
  } = useForm<SignupForm>({
    mode: "onChange",
  });
  const navigate = useNavigate();
  const onSubmit = (data: SignupForm) => {
    navigate("/login");
    console.log("SIGNUP DATA:", data);
  };

  const showError = (field: keyof SignupForm): FieldError | undefined =>
    submitCount > 0 ? errors[field] : undefined;

  const showSuccess = (field: keyof SignupForm): boolean =>
    !!touchedFields[field] && !!watch(field) && !errors[field];

  return (
    <AuthLayout title="Create an account" subtitle="Let’s create your account.">
      <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col">
        {/* Inputs */}
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            {...register("name", {
              required: "Full name is required",
              pattern: {
                value: /^[A-Za-z\s]+$/,
                message: "Name can contain only alphabets",
              },
              onChange: (e) => {
                e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, "");
              },
            })}
            error={showError("name")}
            isSuccess={showSuccess("name")}
          />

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

          <Input
            label="Password"
            placeholder="Enter your password"
            isPassword
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            error={showError("password")}
            isSuccess={showSuccess("password")}
          />

          <p className="text-xs text-gray-500">
            By signing up you agree to our{" "}
            <span className="underline">Terms</span>,{" "}
            <span className="underline">Privacy Policy</span>, and{" "}
            <span className="underline">Cookie Use</span>
          </p>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto space-y-4 pt-4">
          <Button
            type="submit"
            className={!isValid ? "bg-gray-300 text-gray-500" : ""}
          >
            Create an Account
          </Button>

          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-gray-300" />
            <span className="text-xs text-gray-400">Or</span>
            <div className="h-px flex-1 bg-gray-300" />
          </div>

          <Button
            variant="secondary"
            iconLeft={<img src={googleIcon} className="h-5 w-5" />}
          >
            Sign Up with Google
          </Button>

          <Button
            className="bg-blue-600 text-white hover:bg-blue-700"
            iconLeft={<img src={facebookIcon} className="h-5 w-5" />}
          >
            Sign Up with Facebook
          </Button>

          <p className="text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="font-medium underline">
              Log In
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
};

export default Signup;
