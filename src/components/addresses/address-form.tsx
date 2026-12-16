"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import {
  AddressMap,
  type MapLocation,
} from "@/components/addresses/address-map";
import { AddressSteps } from "@/components/addresses/address-steps";
import { FORM_BUTTON_CLASS_NAME } from "@/components/addresses/address-styles";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAddAddress } from "@/hooks/use-add-address";
import { useAddresses } from "@/hooks/use-addresses";
import { useUpdateAddress } from "@/hooks/use-update-address";
import type { Address } from "@/lib/api/addresses";
import {
  addressSchema,
  type AddressValues,
} from "@/lib/schemas/address-schema";

type AddressMessageKey =
  | "titleRequired"
  | "cityRequired"
  | "streetRequired"
  | "phoneRequired"
  | "phoneInvalid";

type AddressFormProps = {
  address?: Address;
  onDone: () => void;
};

const DETAILS_FIELDS = ["title", "city", "street", "phone"] as const;

// Cairo, where the pin starts when the address has no saved location yet.
const DEFAULT_LOCATION: MapLocation = { latitude: 30.0444, longitude: 31.2357 };

export function AddressForm({ address, onDone }: AddressFormProps) {
  // Translation
  const t = useTranslations("Addresses");

  // State
  const [step, setStep] = useState<1 | 2>(1);

  // Query
  const { data: savedAddresses, isPending: isLoadingAddresses } =
    useAddresses();

  // Mutation
  const addAddress = useAddAddress();
  const updateAddress = useUpdateAddress();

  // Form
  const {
    register,
    control,
    trigger,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      title: address?.title ?? "",
      city: address?.city ?? "",
      street: address?.street ?? "",
      phone: address?.phone ?? "",
      // The pin's start position is a form value too, so the location the
      // user sees on the map is the one that gets saved.
      latitude: address?.latitude ?? DEFAULT_LOCATION.latitude,
      longitude: address?.longitude ?? DEFAULT_LOCATION.longitude,
    },
  });

  const latitude = useWatch({ control, name: "latitude" });
  const longitude = useWatch({ control, name: "longitude" });

  // Variables
  const isEditing = Boolean(address);
  const isSaving = addAddress.isPending || updateAddress.isPending;
  // A new address needs the saved list to know if it becomes the primary one,
  // so Add waits until the list has loaded.
  const isWaitingForList = !isEditing && isLoadingAddresses;

  // Functions
  function getErrorMessage(field: (typeof DETAILS_FIELDS)[number]) {
    const key = errors[field]?.message as AddressMessageKey | undefined;
    return key ? t(key) : undefined;
  }

  async function goToLocationStep() {
    const isValid = await trigger(DETAILS_FIELDS);
    if (isValid) setStep(2);
  }

  function changeLocation(location: MapLocation) {
    setValue("latitude", location.latitude);
    setValue("longitude", location.longitude);
  }

  function onSubmit(values: AddressValues) {
    if (address) {
      updateAddress.mutate(
        { id: address.id, input: values },
        { onSuccess: onDone },
      );
      return;
    }

    // The new address becomes the primary one when none is primary: the first
    // address, or the next one after the primary address was deleted. If the
    // list failed to load, it counts as "no primary" too.
    const isPrimary = !savedAddresses?.some((saved) => saved.isPrimary);

    addAddress.mutate({ ...values, isPrimary }, { onSuccess: onDone });
  }

  function renderError(field: (typeof DETAILS_FIELDS)[number]) {
    const message = getErrorMessage(field);
    if (!message) return null;

    return (
      <p id={`address-${field}-error`} className="text-danger text-sm">
        {message}
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <DialogTitle className="text-plain text-3xl leading-none font-bold">
        {isEditing ? t("updateTitle") : t("addTitle")}
      </DialogTitle>

      <AddressSteps currentStep={step} />

      {step === 1 && (
        <>
          <h3 className="text-primary-saturated border-muted border-b pb-3 text-2xl leading-none font-medium">
            {t("stepDetails")}
          </h3>

          {/* The API needs a title, but the Figma form has no field for it yet. */}
          <Field data-invalid={Boolean(errors.title)}>
            <Label htmlFor="address-title">{t("addressName")}</Label>
            <Input
              id="address-title"
              placeholder={t("addressNamePlaceholder")}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title && "address-title-error"}
              {...register("title")}
            />
            {renderError("title")}
          </Field>

          <Field data-invalid={Boolean(errors.city)}>
            <Label htmlFor="address-city">{t("city")}</Label>
            <Input
              id="address-city"
              autoComplete="address-level2"
              placeholder={t("cityPlaceholder")}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city && "address-city-error"}
              {...register("city")}
            />
            {renderError("city")}
          </Field>

          <Field data-invalid={Boolean(errors.street)}>
            <Label htmlFor="address-street">{t("street")}</Label>
            <Textarea
              id="address-street"
              autoComplete="street-address"
              className="min-h-37.5"
              placeholder={t("streetPlaceholder")}
              aria-invalid={Boolean(errors.street)}
              aria-describedby={errors.street && "address-street-error"}
              {...register("street")}
            />
            {renderError("street")}
          </Field>

          {/* The country button comes from the shared phone input, which has
              no hand cursor, so the cursor is set from here. */}
          <Field
            data-invalid={Boolean(errors.phone)}
            className="[&_button]:cursor-pointer"
          >
            <Label htmlFor="address-phone">{t("phone")}</Label>
            <Controller
              control={control}
              name="phone"
              render={({ field }) => (
                <Input
                  type="tel"
                  id="address-phone"
                  defaultCountry="EG"
                  placeholder={t("phonePlaceholder")}
                  countryLabel={t("countryLabel")}
                  searchCountryLabel={t("searchCountry")}
                  noCountryLabel={t("noCountry")}
                  aria-invalid={Boolean(errors.phone)}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            {renderError("phone")}
          </Field>

          <Button
            type="button"
            onClick={goToLocationStep}
            className={FORM_BUTTON_CLASS_NAME}
          >
            {t("next")}
          </Button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="border-muted flex items-center gap-4 border-b pb-3">
            <Button
              type="button"
              aria-label={t("back")}
              onClick={() => setStep(1)}
              className="size-8.75 cursor-pointer rounded-full"
            >
              <ArrowLeft aria-hidden className="size-5 rtl:rotate-180" />
            </Button>
            <h3 className="text-primary-saturated text-2xl leading-none font-medium">
              {t("stepLocation")}
            </h3>
          </div>

          <AddressMap
            location={{ latitude, longitude }}
            onLocationChange={changeLocation}
          />

          <Button
            type="submit"
            disabled={isSaving || isWaitingForList}
            className={FORM_BUTTON_CLASS_NAME}
          >
            {isEditing ? t("updateSubmit") : t("addSubmit")}
          </Button>
        </>
      )}
    </form>
  );
}
