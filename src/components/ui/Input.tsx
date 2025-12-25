  import { type InputHTMLAttributes, useState } from "react";
  import {type FieldError } from "react-hook-form";
  import { MdErrorOutline, MdOutlineRemoveRedEye } from "react-icons/md";
  import { IoEyeOffOutline } from "react-icons/io5";

  interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: FieldError;
    isPassword?: boolean;
    isSuccess?: boolean;
  }

  const Input = ({
    label,
    error,
    isPassword,
    isSuccess,
    ...props
  }: InputProps) => {
    const [show, setShow] = useState(false);

    return (
      <div>
        <label className="mb-1 block text-sm font-medium text-black">
          {label}
        </label>

        <div className="relative">
          <input
            {...props}
            type={isPassword ? (show ? "text" : "password") : props.type}
            className={`
              w-full rounded-xl px-4 py-3 text-sm outline-none border transition
              ${
                error
                  ? "border-red-500"
                  : isSuccess
                  ? "border-green-500"
                  : "border-gray-300"
              }
            `}
          />

          {/* Right Icon */}
          {isPassword ? (
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >

              {show?(<MdOutlineRemoveRedEye className="text-black" />):(<IoEyeOffOutline />)}
            </button>
          ) : error ? (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
              <MdErrorOutline />
            </span>
          ) : isSuccess ? (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">
              ✓
            </span>
          ) : null}
        </div>

        {error && (
          <p className="mt-1 text-xs text-red-500">
            {error.message}
          </p>
        )}
      </div>
    );
  };

  export default Input;
