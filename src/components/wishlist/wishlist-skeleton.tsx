import { useTranslations } from "next-intl";

const SKELETON_ROWS = 3;

// Gray rows in the shape of a wishlist item, shown while the list loads.
export function WishlistSkeleton() {
  // Translation
  const t = useTranslations("Wishlist");

  return (
    <div role="status" className="flex flex-col gap-5">
      <span className="sr-only">{t("loading")}</span>
      {Array.from({ length: SKELETON_ROWS }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="border-subtle flex animate-pulse gap-4 border-b pb-5"
        >
          <div className="bg-soft rounded-base h-35 w-29.25 shrink-0" />
          <div className="flex flex-1 flex-col gap-3 py-1">
            <div className="bg-soft h-3 w-16 rounded" />
            <div className="bg-soft h-5 w-1/2 rounded" />
            <div className="bg-soft h-4 w-24 rounded" />
            <div className="bg-soft mt-auto h-6 w-28 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
