import { site } from "@/data/site";

// Google map that looks up the shop's own business listing by name, centred on its coordinates.
// No API key or paid service needed.
const params = new URLSearchParams({
  q: site.mapSearch,
  ll: `${site.coordinates.lat},${site.coordinates.lng}`,
  z: "17",
  output: "embed",
});
const src = `https://www.google.com/maps?${params.toString()}`;

export function ShopMap({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-sand ${className}`}>
      <iframe
        title="Google map showing The Shoki Store, Sonipat Stand Chowk, Rohtak"
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-[inherit] w-full border-0"
      />
    </div>
  );
}
