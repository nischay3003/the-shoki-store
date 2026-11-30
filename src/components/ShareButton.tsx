"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // User cancelled the share sheet or clipboard is blocked: nothing to do.
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-[1.5px] border-claret px-6 text-sm font-semibold tracking-wide text-claret transition-colors hover:bg-claret hover:text-cream"
    >
      {copied ? <Check size={18} aria-hidden /> : <Share2 size={18} aria-hidden />}
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
