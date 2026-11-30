"use client";

import { Heart } from "lucide-react";
import { myList, useMyList } from "@/lib/my-list";

/** Adds to or removes from My List. "icon" sits on a card photo, "button" sits on a detail page. */
export function SaveButton({ id, name, variant = "icon" }: { id: string; name: string; variant?: "icon" | "button" }) {
  const saved = useMyList().items.some((i) => i.id === id);
  const heart = <Heart size={19} aria-hidden="true" className={saved ? "fill-current" : ""} />;

  if (variant === "button") {
    return (
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => myList.toggle(id)}
        className="inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-claret px-6 text-sm font-semibold tracking-wide hover:bg-sand"
      >
        {heart} {saved ? "Saved to My List" : "Save to My List"}
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${name} to My List`}
      onClick={() => myList.toggle(id)}
      className={`absolute right-2.5 top-2.5 inline-flex size-11 items-center justify-center rounded-full shadow-sm transition-colors ${
        saved ? "bg-claret text-cream" : "bg-cream/95 text-claret hover:bg-blush"
      }`}
    >
      {heart}
    </button>
  );
}
