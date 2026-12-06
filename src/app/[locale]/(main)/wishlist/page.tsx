import { setRequestLocale } from "next-intl/server";

import { auth } from "@/auth";
import { WishlistContent } from "@/components/wishlist/wishlist-content";
import { redirect } from "@/i18n/navigation";
import { getWishlist } from "@/lib/api/get-wishlist";

type WishlistPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
};

export default async function WishlistPage({
  params,
  searchParams,
}: WishlistPageProps) {
  const { locale } = await params;
  const { page } = await searchParams;
  setRequestLocale(locale);

  // A guest has no wishlist, so the page sends them to log in first.
  const session = await auth();
  if (!session) redirect({ href: "/login", locale });

  // If this read fails, the page still opens: the list then loads in the
  // browser and shows its error with a Retry button.
  const serverItems = await getWishlist().catch(() => undefined);

  return (
    <main className="flex flex-1">
      <WishlistContent serverItems={serverItems} currentPage={Number(page)} />
    </main>
  );
}
