"use client";

import { ArrowLeft, FolderHeart } from "lucide-react";
import { useTranslations } from "next-intl";

import { PanelStatusMessage } from "@/components/layout/header/notifications/panel-status-message";
import { Button } from "@/components/ui/button";
import { PaginationControls } from "@/components/ui/pagination";
import { useWishlist } from "@/hooks/use-wishlist";
import { Link } from "@/i18n/navigation";
import type { WishlistItem as WishlistItemData } from "@/lib/api/wishlist";
import { FOCUS_RING_CLASS_NAME } from "@/lib/styles/focus-ring";
import { cn } from "@/lib/utils";

import { ClearWishlistButton } from "./clear-wishlist-button";
import { WishlistEmpty } from "./wishlist-empty";
import { WishlistItem } from "./wishlist-item";
import { WishlistSkeleton } from "./wishlist-skeleton";

// The API returns the whole wishlist at once, so the pages are cut here.
const ITEMS_PER_PAGE = 5;

type WishlistContentProps = {
  serverItems?: WishlistItemData[];
  currentPage: number;
};

function createPageUrl(page: number) {
  return `?page=${page}`;
}

export function WishlistContent({
  serverItems,
  currentPage,
}: WishlistContentProps) {
  // Translation
  const t = useTranslations("Wishlist");

  // Query
  const { data: items, isPending, isError, refetch } = useWishlist(serverItems);

  // Variables
  const totalPages = Math.max(
    1,
    Math.ceil((items?.length ?? 0) / ITEMS_PER_PAGE),
  );
  // A missing or wrong ?page= opens the first page, and a page that no longer
  // exists (after deleting items) opens the last one.
  const page = Math.min(Math.max(1, currentPage || 1), totalPages);
  const pageItems = items?.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  // Functions
  function renderItems() {
    if (isPending) return <WishlistSkeleton />;

    // A failed refetch keeps the old list, so the error shows only when
    // there is no list to show.
    if (isError && !items) {
      return (
        <div className="flex flex-col items-center gap-4 py-10">
          <PanelStatusMessage
            role="alert"
            className="text-soft border-0 p-0 text-base"
          >
            {t("error")}
          </PanelStatusMessage>
          <Button type="button" variant="outline" onClick={() => refetch()}>
            {t("retry")}
          </Button>
        </div>
      );
    }

    if (items.length === 0) return <WishlistEmpty />;

    return (
      <>
        <ul className="flex flex-col gap-5">
          {pageItems?.map((item) => (
            <WishlistItem key={item.id} item={item} />
          ))}
        </ul>
        <PaginationControls
          currentPage={page}
          totalPages={totalPages}
          createPageUrl={createPageUrl}
        />
      </>
    );
  }

  return (
    <section
      aria-labelledby="wishlist-title"
      className="mx-auto flex w-full max-w-320 flex-col gap-4 px-4 py-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-plain flex items-end gap-2.5">
          <FolderHeart aria-hidden="true" size={60} absoluteStrokeWidth />
          <h1 id="wishlist-title" className="text-5xl leading-none font-bold">
            {t("title")}
          </h1>
          {items && (
            <p className="text-soft leading-none">
              {t("count", { count: items.length })}
            </p>
          )}
        </div>
        {items && <ClearWishlistButton disabled={items.length === 0} />}
      </div>

      <div className="border-subtle border-t pt-5">{renderItems()}</div>

      <Link
        href="/products"
        className={cn(
          "bg-primary text-inverse flex h-12 w-fit items-center gap-2.5 rounded-lg px-8 leading-none font-medium transition-opacity hover:opacity-90",
          FOCUS_RING_CLASS_NAME,
        )}
      >
        <ArrowLeft aria-hidden="true" size={20} className="rtl:rotate-180" />
        {t("continueShopping")}
      </Link>
    </section>
  );
}
