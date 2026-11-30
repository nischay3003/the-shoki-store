import type { Metadata } from "next";
import { CustomHamperForm } from "@/components/CustomHamperForm";

export const metadata: Metadata = {
  title: "Custom gift hampers in Rohtak",
  description:
    "Plan a custom gift hamper in Rohtak with The Shoki Store. Share the occasion, budget and likes, and send it to us on WhatsApp.",
  alternates: { canonical: "/custom-hamper" },
};

export default function CustomHamperPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-6 md:px-8 md:pt-10">
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">CUSTOM HAMPER</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">Let&apos;s build one just for them.</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-claret-2 md:text-lg">
          Answer a few quick questions and we&apos;ll open WhatsApp with your ideas ready to send. Nothing is stored on this
          website, and nothing is sent until you tap send.
        </p>
      </header>
      <CustomHamperForm />
    </div>
  );
}
