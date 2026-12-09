"use client";

import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { FOCUS_RING_CLASS_NAME } from "@/lib/styles/focus-ring";
import { cn } from "@/lib/utils";

import { LOGIN_INPUT_CLASS_NAME } from "./header-styles";

type PasswordFieldProps = Omit<React.ComponentProps<"input">, "type"> & {
  id: string;
};

// The rest of the props go to the input, so a form can register it.
export function PasswordField({ id, ...inputProps }: PasswordFieldProps) {
  // Translation
  const t = useTranslations("Header");

  // State
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Functions
  function togglePasswordVisibility() {
    setIsPasswordVisible((isVisible) => !isVisible);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id}>{t("password")}</label>
      <div className="relative">
        <input
          id={id}
          type={isPasswordVisible ? "text" : "password"}
          autoComplete="current-password"
          placeholder={t("passwordPlaceholder")}
          className={cn(LOGIN_INPUT_CLASS_NAME, "pe-12")}
          {...inputProps}
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          aria-label={isPasswordVisible ? t("hidePassword") : t("showPassword")}
          className={cn(
            "absolute inset-y-0 end-0 flex cursor-pointer items-center rounded-xl px-4 text-muted hover:text-default",
            FOCUS_RING_CLASS_NAME,
          )}
        >
          {isPasswordVisible ? (
            <Eye aria-hidden="true" className="size-5" />
          ) : (
            <EyeOff aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>
    </div>
  );
}
