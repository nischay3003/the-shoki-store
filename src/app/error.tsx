"use client";

import { Button } from "@/components/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-6 px-4 py-20 text-center md:py-32">
      <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-6xl">Something went wrong.</h1>
      <p className="max-w-md text-[15px] leading-relaxed text-claret-2 md:text-lg">
        Please try again. If it keeps happening, message us on WhatsApp.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-claret px-6 text-sm font-semibold tracking-wide text-cream hover:bg-claret-2"
        >
          Try again
        </button>
        <Button href="/" variant="outline">
          Back home
        </Button>
      </div>
    </div>
  );
}
