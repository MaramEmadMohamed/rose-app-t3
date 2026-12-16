export default function OrdersLoading() {
  return (
    <main aria-busy="true" className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 sm:px-6">
      <div className="h-10 w-48 animate-pulse rounded bg-muted" />
      {[0, 1].map((skeleton) => (
        <div key={skeleton} className="overflow-hidden rounded-lg border border-default bg-plain">
          <div className="h-10 animate-pulse bg-muted" />
          <div className="space-y-4 p-4">
            <div className="h-6 animate-pulse rounded bg-muted" />
            <div className="h-24 animate-pulse rounded bg-subtle" />
          </div>
        </div>
      ))}
    </main>
  );
}
