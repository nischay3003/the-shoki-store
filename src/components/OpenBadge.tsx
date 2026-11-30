"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { indiaMinutes, openStatus } from "@/lib/open-status";

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 20_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const dot = { open: "bg-green-600", closing: "bg-amber-500", closed: "bg-red-600" };

/** Whether the shop is open at this moment, in India time. Blank until the page is running in the browser. */
export function OpenBadge({ className = "" }: { className?: string }) {
  // Pages are built ahead of time, so the time can only be read in the browser.
  const now = useSyncExternalStore(subscribe, () => indiaMinutes(new Date()), () => null);
  if (now === null) return null;
  const status = openStatus(now, site.openTime, site.closeTime, site.closedNow);
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide ${className}`}>
      <span aria-hidden="true" className={`relative flex size-2.5 rounded-full ${dot[status.state]}`}>
        {status.state !== "closed" && <span className={`absolute inset-0 rounded-full ${dot[status.state]} motion-safe:animate-ping`} />}
      </span>
      {status.text}
    </span>
  );
}
