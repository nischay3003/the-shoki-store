import type { Metadata } from "next";
import { Bow } from "@/components/Bow";
import { Button } from "@/components/Button";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-6 px-4 py-20 text-center md:py-32">
      <Bow className="bow-unroll h-32 w-40 text-claret" />
      <span className="text-xs font-semibold tracking-[0.22em]">404</span>
      <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">This page came untied.</h1>
      <p className="max-w-md text-[15px] leading-relaxed text-claret-2 md:text-lg">
        We couldn&apos;t find what you were looking for. Try our hampers, or ask us on WhatsApp.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/hampers">Browse hampers</Button>
        <Button href="/" variant="outline">
          Back home
        </Button>
        <WhatsAppButton message={messages.general()} variant="outline">
          Ask on WhatsApp
        </WhatsAppButton>
      </div>
    </div>
  );
}
