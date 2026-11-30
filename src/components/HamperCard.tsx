import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SaveButton } from "@/components/SaveButton";
import { availabilityLabel, type Hamper } from "@/data/types";
import { formatPrice } from "@/lib/whatsapp";

type Props = { hamper: Hamper; sizes?: string; headingLevel?: 2 | 3; overlay?: ReactNode };

export function HamperCard({ hamper, sizes, headingLevel = 3, overlay }: Props) {
  const Heading = `h${headingLevel}` as const;
  const price = formatPrice(hamper.price);
  return (
    <div className="card relative">
    <Link href={`/hampers/${hamper.slug}`} className="group flex flex-col gap-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-sand">
        <Image
          src={hamper.image}
          alt={hamper.imageAlt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 230px"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {overlay}
      </div>
      <Heading className="font-serif text-2xl font-semibold leading-[1.05] md:text-[28px]">{hamper.name}</Heading>
      <p className="text-sm">
        <b>{price ?? "Price on WhatsApp"}</b>
        <span className="text-claret-2"> · {availabilityLabel[hamper.availability]}</span>
      </p>
    </Link>
      <SaveButton id={`hamper:${hamper.slug}`} name={hamper.name} />
    </div>
  );
}
