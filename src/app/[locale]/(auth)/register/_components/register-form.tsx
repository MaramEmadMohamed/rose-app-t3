"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";

import { AuthHeading } from "@/components/auth/auth-heading";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useRouter } from "@/i18n/navigation";
import { useRegister } from "@/hooks/use-register";
import {
  registerSchema,
  type RegisterValues,
} from "@/lib/schemas/register-schema";

type RegisterFieldMessageKey =
  | "firstNameRequired"
  | "lastNameRequired"
  | "emailRequired"
  | "emailInvalid"
  | "phoneRequired"
  | "phoneInvalid"
  | "passwordRequired"
  | "passwordTooShort"
  | "confirmPasswordRequired"
  | "passwordsDoNotMatch";

export function RegisterForm() {
  const t = useTranslations("Register");
  const router = useRouter();
  const { mutate: register, isPending } = useRegister();

  const {
    register: registerField,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const firstNameMessage = errors.firstName?.message as
    | RegisterFieldMessageKey
    | undefined;
  const lastNameMessage = errors.lastName?.message as
    | RegisterFieldMessageKey
    | undefined;
  const emailMessage = errors.email?.message as
    | RegisterFieldMessageKey
    | undefined;
  const phoneMessage = errors.phone?.message as
    | RegisterFieldMessageKey
    | undefined;
  const passwordMessage = errors.password?.message as
    | RegisterFieldMessageKey
    | undefined;
  const confirmPasswordMessage = errors.confirmPassword?.message as
    | RegisterFieldMessageKey
    | undefined;

  function onSubmit(values: RegisterValues) {
    register(values, {
      onSuccess: () => router.replace("/login"),
    });
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <AuthHeading title={t("title")} subtitle={t("subtitle")} />

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.firstName)}>
            <Label htmlFor="register-first-name">{t("firstName")}</Label>
            <Input
              id="register-first-name"
              autoComplete="given-name"
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={
                firstNameMessage ? "register-first-name-error" : undefined
              }
              {...registerField("firstName")}
            />
            {firstNameMessage && (
              <p
                id="register-first-name-error"
                className="text-danger text-sm"
              >
                {t(firstNameMessage)}
              </p>
            )}
          </Field>

          <Field data-invalid={Boolean(errors.lastName)}>
            <Label htmlFor="register-last-name">{t("lastName")}</Label>
            <Input
              id="register-last-name"
              autoComplete="family-name"
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={
                lastNameMessage ? "register-last-name-error" : undefined
              }
              {...registerField("lastName")}
            />
            {lastNameMessage && (
              <p id="register-last-name-error" className="text-danger text-sm">
                {t(lastNameMessage)}
              </p>
            )}
          </Field>
        </div>

        <Field data-invalid={Boolean(errors.email)}>
          <Label htmlFor="register-email">{t("email")}</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={emailMessage ? "register-email-error" : undefined}
            {...registerField("email")}
          />
          {emailMessage && (
            <p id="register-email-error" className="text-danger text-sm">
              {t(emailMessage)}
            </p>
          )}
        </Field>

        <Field data-invalid={Boolean(errors.phone)}>
          <Label htmlFor="register-phone">{t("phone")}</Label>
          <Controller
            control={control}
            name="phone"
            render={({ field }) => (
              <Input
                type="tel"
                id="register-phone"
                autoComplete="tel"
                defaultCountry="EG"
                placeholder={t("phonePlaceholder")}
                countryLabel={t("countryLabel")}
                searchCountryLabel={t("searchCountry")}
                noCountryLabel={t("noCountry")}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  phoneMessage ? "register-phone-error" : undefined
                }
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          {phoneMessage && (
            <p id="register-phone-error" className="text-danger text-sm">
              {t(phoneMessage)}
            </p>
          )}
        </Field>

        <Field data-invalid={Boolean(errors.password)}>
          <Label htmlFor="register-password">{t("password")}</Label>
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            placeholder={t("passwordPlaceholder")}
            showPasswordLabel={t("showPassword")}
            hidePasswordLabel={t("hidePassword")}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              passwordMessage ? "register-password-error" : undefined
            }
            {...registerField("password")}
          />
          {passwordMessage && (
            <p id="register-password-error" className="text-danger text-sm">
              {t(passwordMessage)}
            </p>
          )}
        </Field>

        <Field data-invalid={Boolean(errors.confirmPassword)}>
          <Label htmlFor="register-confirm-password">
            {t("confirmPassword")}
          </Label>
          <Input
            id="register-confirm-password"
            type="password"
            autoComplete="new-password"
            placeholder={t("passwordPlaceholder")}
            showPasswordLabel={t("showPassword")}
            hidePasswordLabel={t("hidePassword")}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              confirmPasswordMessage
                ? "register-confirm-password-error"
                : undefined
            }
            {...registerField("confirmPassword")}
          />
          {confirmPasswordMessage && (
            <p
              id="register-confirm-password-error"
              className="text-danger text-sm"
            >
              {t(confirmPasswordMessage)}
            </p>
          )}
        </Field>

        <Button type="submit" disabled={isPending} className="mt-2 w-full">
          {isPending ? t("submitting") : t("submit")}
        </Button>
      </form>

      <p className="border-soft border-t pt-4 text-center text-sm">
        {t("haveAccount")}{" "}
        <Link
          href="/login"
          className="text-primary font-semibold hover:underline"
        >
          {t("login")}
        </Link>
      </p>
    </div>
  );
}
