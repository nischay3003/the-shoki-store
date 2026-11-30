import { messages, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

// Mobile-only floating button. Pages can pass a more specific message later.
export function WhatsAppSticky({ message = messages.general() }: { message?: string }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-pop fixed inset-x-4 bottom-4 z-50 flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-claret text-sm font-semibold tracking-wide text-cream shadow-[0_8px_24px_rgba(76,24,40,0.35)] sm:hidden"
    >
      <WhatsAppIcon /> Enquire on WhatsApp
    </a>
  );
}
