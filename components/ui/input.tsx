"use client";

import React, { useState, forwardRef } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name?: string;
  type?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  isLoading?: boolean;
  error?: string;
  wrapperClassName?: string;
  inputClassName?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = "text",
      placeholder,
      className = "",
      inputClassName = "",
      wrapperClassName = "",
      startIcon,
      endIcon,
      disabled,
      isLoading,
      error,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    const computedType = isPassword
      ? showPassword
        ? "text"
        : "password"
      : type;

    const hasError = Boolean(error);

    return (
      <div className={`w-full flex flex-col gap-1 ${wrapperClassName}`}>
        <div
          className={`
            relative flex items-center rounded-md border px-2.5 py-2
            dark:bg-transparent bg-white
            transition
            ${hasError ? "border-red-500" : "border-[#D9D9D9]"}
            ${
              disabled
                ? "!bg-gray-200/50 dark:bg-[#D9D9D9] cursor-not-allowed"
                : ""
            }
            focus-within:border-customBlue-500 focus-within:border-blue-600
            ${className}
          `}
        >
          {startIcon && (
            <div className="mr-3 text-[#899CC9] dark:text-gray-200">
              {startIcon}
            </div>
          )}

          <input
            ref={ref}
            {...props}
            type={computedType}
            placeholder={placeholder}
            disabled={disabled}
            className={`
              w-full bg-transparent text-sm  outline-none
              placeholder:text-[#899CC9] dark:placeholder:text-white/50
              text-black dark:text-white
              ${disabled ? "text-gray-400/70 cursor-not-allowed select-none" : ""}
              ${inputClassName}
            `}
          />

          <div className="ml-3 flex items-center">
            {isLoading ? (
              <Loader2 size={18} className="animate-spin text-blue-700" />
            ) : isPassword ? (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-[#899CC9] dark:text-gray-100 z-50"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            ) : endIcon ? (
              <span className="text-gray-400 dark:text-gray-100">
                {endIcon}
              </span>
            ) : null}
          </div>
        </div>

        {hasError && (
          <p className="ml-3 text-xs font-medium text-red-500">{error}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
