import { getAddresses } from "@/features/checkout/api/get-addresses";
import { AddressList } from "@/features/checkout/components/address-list";
import { getServerAccessToken } from "@/features/checkout/lib/get-server-access-token";
import { redirect } from "@/i18n/navigation";
import type { Address } from "@/lib/api/addresses";

type CheckoutPageProps = {
  params: Promise<{ locale: string }>;
};

async function loadAddresses(token: string): Promise<Address[] | undefined> {
  try {
    return await getAddresses(token);
  } catch {
    return undefined;
  }
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { locale } = await params;

  const token = await getServerAccessToken();
  if (!token) return redirect({ href: "/login", locale });
  const addresses = await loadAddresses(token);

  return <AddressList initialAddresses={addresses} />;
}
