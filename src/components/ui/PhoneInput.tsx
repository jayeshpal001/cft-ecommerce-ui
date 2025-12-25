import { type FieldError } from "react-hook-form";
import { useState } from "react";
import { MdErrorOutline } from "react-icons/md";

interface Country {
  code: string;
  dialCode: string;
  flag: string;
}

const COUNTRIES: Country[] = [
  { code: "US", dialCode: "+1", flag: "🇺🇸" },
  { code: "IN", dialCode: "+91", flag: "🇮🇳" },
  { code: "UK", dialCode: "+44", flag: "🇬🇧" },
];

interface PhoneInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: FieldError;
  isSuccess?: boolean;
}

const PhoneInput = ({
  label,
  value,
  onChange,
  error,
  isSuccess,
}: PhoneInputProps) => {
  const [country, setCountry] = useState(COUNTRIES[0]);

  return (
    <div>
      {/* LABEL */}
      <label className="mb-1 block text-sm font-medium text-black">
        {label}
      </label>

      {/* INPUT WRAPPER */}
      <div className="relative">
        <div
          className={`
            flex items-center gap-2 w-full rounded-xl px-3 py-3 text-sm outline-none border transition
            ${
              error
                ? "border-red-500"
                : isSuccess
                ? "border-green-500"
                : "border-gray-300"
            }
          `}
        >
          {/* COUNTRY SELECT */}
          <select
            value={country.code}
            onChange={(e) =>
              setCountry(
                COUNTRIES.find(c => c.code === e.target.value)!
              )
            }
            className="bg-transparent text-sm outline-none cursor-pointer"
          >
            {COUNTRIES.map(c => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.dialCode}
              </option>
            ))}
          </select>

          {/* PHONE INPUT */}
          <input
            value={value}
            onChange={(e) =>
              onChange(e.target.value.replace(/\D/g, ""))
            }
            placeholder="234 453 231 506"
            inputMode="numeric"
            className="flex-1 bg-transparent text-sm outline-none"
          />
        </div>

        {/* RIGHT ICON (ERROR / SUCCESS) */}
        {error ? (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
            <MdErrorOutline />
          </span>
        ) : isSuccess ? (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">
            ✓
          </span>
        ) : null}
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <p className="mt-1 text-xs text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default PhoneInput;
