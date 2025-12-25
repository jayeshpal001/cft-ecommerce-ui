import { useForm, Controller } from "react-hook-form";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PhoneInput from "../../components/ui/PhoneInput";
import { PiBellBold } from "react-icons/pi";
import type { FieldError } from "react-hook-form";

interface MyDetailsForm {
  fullName: string;
  email: string;
  dob: string;
  gender: string;
  phone: string;
}

const MyDetails = () => {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid, touchedFields, submitCount },
  } = useForm<MyDetailsForm>({
    mode: "onChange",
  });

  const onSubmit = (data: MyDetailsForm) => {
    console.log("MY DETAILS DATA ", data);
  };

  const showError = (
    field: keyof MyDetailsForm
  ): FieldError | undefined =>
    submitCount > 0 ? errors[field] : undefined;

  const showSuccess = (field: keyof MyDetailsForm): boolean =>
    !!touchedFields[field] &&
    !!watch(field) &&
    !errors[field];

  return (
    <PageLayout>
      <PageHeader
        title="My Details"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 py-6"
      >
        {/* FULL NAME */}
        <Input
          label="Full Name"
          placeholder="Enter your full name"
          {...register("fullName", {
            required: "Full name is required",
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: "Name can contain only alphabets",
            },
            onChange: (e) => {
              e.target.value = e.target.value.replace(/[^A-Za-z\s]/g, "");
            },
          })}
          error={showError("fullName")}
          isSuccess={showSuccess("fullName")}
        />

        {/* EMAIL */}
        <Input
          label="Email Address"
          placeholder="Enter your email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email address",
            },
          })}
          error={showError("email")}
          isSuccess={showSuccess("email")}
        />

        {/* DATE OF BIRTH */}
        <Input
          label="Date of Birth"
          type="date"
          {...register("dob", {
            required: "Date of birth is required",
          })}
          error={showError("dob")}
          isSuccess={showSuccess("dob")}
        />

        {/* GENDER */}
        <div>
          <label className="mb-1 block text-sm font-medium text-black">
            Gender
          </label>

          <select
            {...register("gender", {
              required: "Gender is required",
            })}
            className={`
              w-full rounded-xl px-4 py-3 text-sm outline-none border
              ${
                showError("gender")
                  ? "border-red-500"
                  : showSuccess("gender")
                  ? "border-green-500"
                  : "border-gray-300"
              }
            `}
          >
            <option value="">Choose gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          {showError("gender") && (
            <p className="mt-1 text-xs text-red-500">
              {errors.gender?.message}
            </p>
          )}
        </div>

        {/* PHONE NUMBER (COUNTRY CODE + FLAG) */}
        <Controller
          control={control}
          name="phone"
          rules={{
            required: "Phone number is required",
            minLength: {
              value: 10,
              message: "Enter a valid phone number",
            },
          }}
          render={({ field }) => (
            <PhoneInput
              label="Phone Number"
              value={field.value || ""}
              onChange={field.onChange}
              error={errors.phone}
              isSuccess={!!touchedFields.phone && !errors.phone}
            />
          )}
        />

        {/* SUBMIT */}
        <div className="py-10">
            <Button
          type="submit"
          className={!isValid ? "bg-gray-300 text-gray-500" : ""}
        >
          Submit
        </Button>
        </div>
        
      </form>
    </PageLayout>
  );
};

export default MyDetails;
