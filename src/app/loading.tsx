import { CookieLoader } from "@/components/CookieLoader";

// Shown by Next.js while a page is still loading. It fades in after a short delay (see
// globals.css), so fast page changes never flash it. Becomes more visible if pages turn dynamic.
export default function Loading() {
  return (
    <div className="loader-delay flex min-h-[60vh] items-center justify-center px-4">
      <CookieLoader />
    </div>
  );
}
