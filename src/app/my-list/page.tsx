import type { Metadata } from "next";
import { MyListView } from "@/components/MyListView";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "My List",
  description: "The hampers and products you saved, ready to send to The Shoki Store on WhatsApp.",
  // Each visitor's list is private to their device, so there is nothing to index.
  robots: { index: false, follow: true },
};

export default function MyListPage() {
  return (
    <div id="my-list" className="mx-auto flex w-full max-w-[1100px] flex-col gap-8 px-4 pt-4 md:px-8 md:pt-8">
      <div className="flex flex-col gap-3">
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-6xl">My List</h1>
        <p className="max-w-lg text-[15px] leading-relaxed text-claret-2">
          Saved on this device only. Nothing is ordered or paid here: send the list and we&apos;ll reply on WhatsApp.
        </p>
      </div>
      <MyListView catalog={catalog} />
    </div>
  );
}
