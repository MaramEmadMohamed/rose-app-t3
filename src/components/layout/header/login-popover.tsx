"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { useLogin } from "@/hooks/use-login";
import { Link, useRouter } from "@/i18n/navigation";
import { LOGIN_ERROR_CODE } from "@/lib/auth/auth-errors";
import { loginSchema, type LoginValues } from "@/lib/schemas/login-schema";
import { FOCUS_RING_CLASS_NAME } from "@/lib/styles/focus-ring";
import { cn } from "@/lib/utils";

import { LOGIN_INPUT_CLASS_NAME } from "./header-styles";
import { PasswordField } from "./password-field";

type FieldMessageKey = "usernameRequired" | "passwordRequired";

// Same login as the /login page (useLogin), but the user stays on the page.
export function LoginPopover() {
  // Translation
  const t = useTranslations("Header");
  const tLogin = useTranslations("Login");

  // Navigation
  const router = useRouter();

  // Query
  const queryClient = useQueryClient();

  // Mutation
  const { mutate: login, isPending } = useLogin();

  // Form
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  // Variables
  const usernameMessage = errors.username?.message as
    FieldMessageKey | undefined;
  const passwordMessage = errors.password?.message as
    FieldMessageKey | undefined;

  // Functions
  function handleLoginSuccess() {
    reset();
    // Data asked for before login (addresses, wishlist) got a 401, so ask again.
    queryClient.invalidateQueries();
    router.refresh();
    // The popover opens on hover and focus, so blurring the form closes it.
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  function onSubmit(values: LoginValues) {
    clearErrors("root");
    login(values, {
      onSuccess: (result) => {
        if (result.success) {
          handleLoginSuccess();
          return;
        }

        const isWrongPassword =
          result.code === LOGIN_ERROR_CODE.INVALID_CREDENTIALS;
        setError("root", {
          message: isWrongPassword
            ? tLogin("invalidCredentials")
            : t("loginError"),
        });
      },
      onError: () => setError("root", { message: t("loginError") }),
    });
  }

  return (
    <div className="w-98.25 overflow-hidden rounded-lg bg-plain text-plain shadow-soft-lg">
      <div className="grid grid-cols-2 text-center">
        <span
          aria-current="page"
          className="bg-primary px-4 py-3.5 text-primary-foreground"
        >
          {t("login")}
        </span>
        <Link
          href="/register"
          className={cn(
            "bg-subtle px-4 py-3.5 transition-colors hover:bg-muted",
            FOCUS_RING_CLASS_NAME,
          )}
        >
          {t("register")}
        </Link>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 p-4"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-popover-username">{t("username")}</label>
          <input
            id="login-popover-username"
            autoComplete="username"
            placeholder={t("usernamePlaceholder")}
            aria-invalid={Boolean(usernameMessage)}
            aria-describedby={
              usernameMessage ? "login-popover-username-error" : undefined
            }
            className={LOGIN_INPUT_CLASS_NAME}
            {...register("username")}
          />
          {usernameMessage && (
            <p
              id="login-popover-username-error"
              className="text-danger text-sm"
            >
              {tLogin(usernameMessage)}
            </p>
          )}
        </div>

        <PasswordField
          id="login-popover-password"
          aria-invalid={Boolean(passwordMessage)}
          aria-describedby={
            passwordMessage ? "login-popover-password-error" : undefined
          }
          {...register("password")}
        />
        {passwordMessage && (
          <p
            id="login-popover-password-error"
            className="text-danger -mt-3 text-sm"
          >
            {tLogin(passwordMessage)}
          </p>
        )}

        <Link
          href="/forgot-password"
          className={cn(
            "self-end rounded-sm text-sm font-semibold text-primary-saturated hover:underline",
            FOCUS_RING_CLASS_NAME,
          )}
        >
          {t("forgotPassword")}
        </Link>

        {errors.root?.message && (
          <p role="alert" className="text-danger text-center text-sm">
            {errors.root.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className={cn(
            "h-10.25 cursor-pointer rounded-xl bg-primary px-4 text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60",
            FOCUS_RING_CLASS_NAME,
          )}
        >
          {isPending ? tLogin("submitting") : t("login")}
        </button>
      </form>
    </div>
  );
}
