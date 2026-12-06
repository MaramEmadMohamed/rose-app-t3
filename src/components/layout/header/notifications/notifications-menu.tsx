"use client";

import { Bell } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useRef, useState } from "react";

import { useDismiss } from "@/hooks/use-dismiss";
import { useUnreadNotificationsCount } from "@/hooks/use-notifications";
import { cn } from "@/lib/utils";

import { HeaderBadge } from "../header-badge";
import { NotificationsPanel } from "./notifications-panel";

export function NotificationsMenu({ triggerClassName }: { triggerClassName: string }) {
  // Translation
  const t = useTranslations("Notifications");

  // State
  const [isOpen, setIsOpen] = useState(false);

  // Ref
  const menuRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // Query
  const { data: unreadCount = 0 } = useUnreadNotificationsCount();

  // Custom hooks
  useDismiss({ ref: menuRef, isOpen, onDismiss: () => setIsOpen(false) });

  // Variables
  const hasUnread = unreadCount > 0;

  // Functions
  function togglePanel() {
    setIsOpen((isPanelOpen) => !isPanelOpen);
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={togglePanel}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={
          hasUnread
            ? t("bellLabelWithCount", { count: unreadCount })
            : t("bellLabel")
        }
        className={cn(triggerClassName, "relative")}
      >
        <Bell aria-hidden="true" className="size-5" />
        <HeaderBadge count={unreadCount} />
      </button>

      {isOpen && (
        <div id={panelId} className="absolute end-0 top-full z-50 mt-3">
          <NotificationsPanel unreadCount={unreadCount} />
        </div>
      )}
    </div>
  );
}
