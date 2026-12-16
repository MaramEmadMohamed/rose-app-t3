"use client";

import { useTranslations } from "next-intl";

interface OrdersErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function OrdersError({ reset }: OrdersErrorProps) {
  // Translation
  const t = useTranslations();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <div role="alert" className="rounded-xl border border-danger-faint bg-danger-faint p-8 text-center text-danger">
        <p>{t("orders_load_error")}</p>
        <button type="button" onClick={reset} className="mt-4 rounded-md bg-primary px-4 py-2 font-semibold text-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          {t("orders_retry")}
        </button>
      </div>
    </main>
  );
}

