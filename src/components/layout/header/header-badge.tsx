const MAX_BADGE_COUNT = 99;

type HeaderBadgeProps = {
  count: number;
};

// The small red number on a header icon (notifications, wishlist).
// Screen readers skip it: each icon says its count in its own label.
export function HeaderBadge({ count }: HeaderBadgeProps) {
  if (count <= 0) return null;

  return (
    <span
      aria-hidden="true"
      className="bg-danger absolute -end-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white"
    >
      {count > MAX_BADGE_COUNT ? `${MAX_BADGE_COUNT}+` : count}
    </span>
  );
}
