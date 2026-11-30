import Image from "next/image";
import { instagramPosts } from "@/data/instagram";
import { instagramUrl, site } from "@/data/site";

export function InstagramGrid() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 md:px-8" aria-labelledby="ig-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">ON INSTAGRAM</span>
          <h2 id="ig-title" className="font-serif text-[34px] font-semibold leading-[1.05] md:text-5xl">
            @{site.instagramHandle}
          </h2>
        </div>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] font-semibold tracking-wide hover:text-claret-2"
        >
          Follow us →
        </a>
      </div>
      <ul className="mt-6 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
        {instagramPosts.map((p, i) => (
          <li key={i}>
            <a
              href={p.href || instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-sand p-2 text-center text-[11px] leading-snug text-claret-2"
            >
              {p.image ? (
                <Image src={p.image} alt={p.alt} fill sizes="(min-width: 768px) 16vw, 33vw" className="object-cover" />
              ) : (
                <>
                  Photo coming soon
                  <span className="sr-only"> ({p.alt} on Instagram)</span>
                </>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
