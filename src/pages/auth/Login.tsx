import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import googleIcon from "../../assets/icons/google-Icon.png";
import facebookIcon from "../../assets/icons/facebook-Icon.png";
import type { FieldError } from "react-hook-form";

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate(); 
  const {
    register,
    handleSubmit,
    watch,
    formState: {
      errors,
      isValid,
      touchedFields,
      submitCount,
    },
  } = useForm<LoginForm>({
    mode: "onChange",
  });

  const onSubmit = (data: LoginForm) => {
    navigate("/home")
    console.log("LOGIN DATA:", data);
  };

  //  show error only after submit
  const showError = (
    field: keyof LoginForm
  ): FieldError | undefined =>
    submitCount > 0 ? errors[field] : undefined;

  // show success when touched + value + no error
  const showSuccess = (field: keyof LoginForm): boolean =>
    !!touchedFields[field] &&
    !!watch(field) &&
    !errors[field];

  return (
    <AuthLayout
      title="Login to your account"
      subtitle="It’s great to see you again."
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
          {/* Inputs */}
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

            <Input
              label="Password"
              placeholder="Enter your password"
              isPassword
              {...register("password", {
                required: "Password is required",
              })}
              error={showError("password")}
              isSuccess={showSuccess("password")}
            />

            {/* Forgot Password */}
            <p className="text-sm text-gray-500">
              Forgot your password?{" "}
              <Link
                to="/forgot-password"
                className="font-medium text-black underline"
              >
                Reset your password
              </Link>
            </p>
          </div>

          {/* Bottom Section */}
          <div className="mt-auto space-y-4 pt-6">
            <Button
              type="submit"
              className={!isValid ? "bg-gray-300 text-gray-500" : ""}
            >
              Login
            </Button>

            {/* Divider */}
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-gray-300" />
              <span className="text-xs text-gray-400">Or</span>
              <div className="h-px flex-1 bg-gray-300" />
            </div>

            {/* Social Login */}
            <Button
              variant="secondary"
              iconLeft={<img src={googleIcon} className="h-5 w-5" />}
            >
              Login with Google
            </Button>

            <Button
              className="bg-blue-600 text-white hover:bg-blue-700"
              iconLeft={<img src={facebookIcon} className="h-5 w-5" />}
            >
              Login with Facebook
            </Button>

            {/* Bottom Link */}
            <p className="text-center text-sm text-gray-500">
              Don’t have an account?{" "}
              <Link to="/signup" className="font-medium underline">
                Join
              </Link>
            </p>
          </div>
        </form>
      </div>
    </AuthLayout>

  );
};

export default Login;
