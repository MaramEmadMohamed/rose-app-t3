"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LocateFixed } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { AddressSteps } from "@/components/addresses/address-steps";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAddressActions } from "@/hooks/use-addresses";
import type { Address, AddressInput } from "@/lib/api/addresses";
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

// Cairo, used until the user shares a location or picks a saved one.
const DEFAULT_LOCATION = { latitude: 30.0444, longitude: 31.2357 };
const MAP_SPAN = 0.01;

function getMapUrl(latitude: number, longitude: number) {
  const box = [
    longitude - MAP_SPAN,
    latitude - MAP_SPAN,
    longitude + MAP_SPAN,
    latitude + MAP_SPAN,
  ].join(",");

  return `https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${latitude},${longitude}`;
}

export function AddressForm({ address, onDone }: AddressFormProps) {
  // Translation
  const t = useTranslations("Addresses");

  // State
  const [step, setStep] = useState<1 | 2>(1);
  const [isLocating, setIsLocating] = useState(false);
  const [locationFailed, setLocationFailed] = useState(false);

  // Mutation
  const { addAddress, editAddress } = useAddressActions();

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
      latitude: address?.latitude ?? undefined,
      longitude: address?.longitude ?? undefined,
    },
  });

  const watchedLatitude = useWatch({ control, name: "latitude" });
  const watchedLongitude = useWatch({ control, name: "longitude" });

  // Variables
  const isEditing = Boolean(address);
  const isSaving = addAddress.isPending || editAddress.isPending;
  const latitude = watchedLatitude ?? DEFAULT_LOCATION.latitude;
  const longitude = watchedLongitude ?? DEFAULT_LOCATION.longitude;

  // Functions
  function getErrorMessage(field: (typeof DETAILS_FIELDS)[number]) {
    const key = errors[field]?.message as AddressMessageKey | undefined;
    return key ? t(key) : undefined;
  }

  async function goToLocationStep() {
    const isValid = await trigger(DETAILS_FIELDS);
    if (isValid) setStep(2);
  }

  function findMyLocation() {
    setIsLocating(true);
    setLocationFailed(false);

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setValue("latitude", coords.latitude);
        setValue("longitude", coords.longitude);
        setIsLocating(false);
      },
      () => {
        setLocationFailed(true);
        setIsLocating(false);
      },
    );
  }

  function onSubmit(values: AddressValues) {
    const input: AddressInput = { ...values };

    if (address) {
      editAddress.mutate({ id: address.id, input }, { onSuccess: onDone });
      return;
    }

    addAddress.mutate(input, { onSuccess: onDone });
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
      <DialogTitle className="text-plain text-3xl font-semibold">
        {isEditing ? t("updateTitle") : t("addTitle")}
      </DialogTitle>

      <AddressSteps currentStep={step} />

      {step === 1 && (
        <>
          <h3 className="text-primary-saturated border-muted border-b pb-2 text-2xl">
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
              rows={5}
              autoComplete="street-address"
              placeholder={t("streetPlaceholder")}
              aria-invalid={Boolean(errors.street)}
              aria-describedby={errors.street && "address-street-error"}
              {...register("street")}
            />
            {renderError("street")}
          </Field>

          <Field data-invalid={Boolean(errors.phone)}>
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
            size="lg"
            onClick={goToLocationStep}
            className="mt-4 w-full"
          >
            {t("next")}
          </Button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="border-muted flex items-center gap-3 border-b pb-2">
            <Button
              type="button"
              size="icon-lg"
              aria-label={t("back")}
              onClick={() => setStep(1)}
              className="rounded-full"
            >
              <ArrowLeft aria-hidden className="rtl:rotate-180" />
            </Button>
            <h3 className="text-primary-saturated text-2xl">
              {t("stepLocation")}
            </h3>
          </div>

          <div className="relative overflow-hidden rounded-lg">
            <iframe
              title={t("stepLocation")}
              src={getMapUrl(latitude, longitude)}
              className="h-72 w-full border-0"
              loading="lazy"
            />
            <Button
              type="button"
              variant="outline"
              disabled={isLocating}
              onClick={findMyLocation}
              className="border-primary text-primary-saturated bg-plain absolute end-3 top-3 rounded-full"
            >
              <LocateFixed aria-hidden />
              {t("findMyLocation")}
            </Button>
          </div>

          {locationFailed && (
            <p role="alert" className="text-danger text-sm">
              {t("locationError")}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={isSaving}
            className="mt-4 w-full"
          >
            {isEditing ? t("updateSubmit") : t("addSubmit")}
          </Button>
        </>
      )}
    </form>
  );
}
