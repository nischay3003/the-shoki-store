import Image from "next/image";

// Small bouncing basket in the top banner that jumps to the hamper builder.
export function PackTeaser() {
  return (
    <a
      href="#pack-your-hamper"
      className="inline-flex min-h-14 w-fit items-center gap-3 rounded-full bg-lilac py-2 pl-3 pr-5 text-sm font-semibold text-claret transition-colors hover:bg-blush"
    >
      <Image src="/images/hamper-builder/web/basket-back.webp" alt="" width={900} height={946} sizes="40px" className="pack-bounce size-10 object-contain" />
      Pack your own hamper ↓
    </a>
  );
}
