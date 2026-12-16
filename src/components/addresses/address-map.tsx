"use client";

import { useMutation } from "@tanstack/react-query";
import {
  AdvancedMarker,
  APIProvider,
  Map,
  useMap,
  type MapMouseEvent,
} from "@vis.gl/react-google-maps";
import { MapPinHouse } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

export type MapLocation = {
  latitude: number;
  longitude: number;
};

type AddressMapProps = {
  location: MapLocation;
  onLocationChange: (location: MapLocation) => void;
};

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

// A draggable marker needs a map ID. DEMO_MAP_ID is Google's ID for testing,
// used until the team adds its own.
const GOOGLE_MAPS_MAP_ID =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID ?? "DEMO_MAP_ID";

const MAP_ZOOM = 15;

// Find My Location follows the "my location" sample in the Google Maps docs:
// the browser asks the user first, and only then gives the position.
// enableHighAccuracy uses the phone's GPS, so the pin lands on the street.
function locateUser(): Promise<MapLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("This browser can't share its location"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      reject,
      { enableHighAccuracy: true },
    );
  });
}

// True when the user pressed "Block" on the browser's permission prompt.
function isPermissionDenied(error: unknown) {
  return (
    error instanceof GeolocationPositionError &&
    error.code === error.PERMISSION_DENIED
  );
}

function AddressMapContent({ location, onLocationChange }: AddressMapProps) {
  // Translation
  const t = useTranslations("Addresses");

  // Context
  const map = useMap();

  // Mutation
  const locate = useMutation({
    mutationFn: locateUser,
    onSuccess: (found) => {
      onLocationChange(found);
      map?.panTo({ lat: found.latitude, lng: found.longitude });
    },
  });

  // Variables
  const position = { lat: location.latitude, lng: location.longitude };

  // Functions
  function movePin({ lat, lng }: google.maps.LatLngLiteral) {
    onLocationChange({ latitude: lat, longitude: lng });
  }

  function handleMapClick(event: MapMouseEvent) {
    if (event.detail.latLng) movePin(event.detail.latLng);
  }

  function handleDragEnd(event: google.maps.MapMouseEvent) {
    if (event.latLng) movePin(event.latLng.toJSON());
  }

  return (
    <>
      <div className="relative overflow-hidden rounded-lg">
        <Map
          mapId={GOOGLE_MAPS_MAP_ID}
          defaultCenter={position}
          defaultZoom={MAP_ZOOM}
          gestureHandling="greedy"
          disableDefaultUI
          onClick={handleMapClick}
          className="h-87.25 w-full"
        >
          <AdvancedMarker
            position={position}
            draggable
            onDragEnd={handleDragEnd}
          />
        </Map>

        <Button
          type="button"
          variant="outline"
          disabled={locate.isPending}
          onClick={() => locate.mutate()}
          className="border-primary-saturated text-primary-saturated bg-plain absolute end-4 top-4 h-auto cursor-pointer gap-2.5 rounded-xl px-3.5 py-2.5 font-semibold"
        >
          <MapPinHouse aria-hidden className="size-5" />
          {t("findMyLocation")}
        </Button>
      </div>

      {locate.isError && (
        <p role="alert" className="text-danger text-sm">
          {isPermissionDenied(locate.error)
            ? t("locationDenied")
            : t("locationError")}
        </p>
      )}
    </>
  );
}

// The provider loads Google Maps once. The map itself sits in a child,
// because useMap only works inside the provider.
export function AddressMap(props: AddressMapProps) {
  // Translation
  const locale = useLocale();

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language={locale}>
      <AddressMapContent {...props} />
    </APIProvider>
  );
}
