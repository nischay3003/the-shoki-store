import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppButton({
  message,
  children = "Enquire on WhatsApp",
  variant = "solid",
  className = "",
}: {
  message: string;
  children?: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const style =
    variant === "solid"
      ? "bg-claret text-cream hover:bg-claret-2"
      : "border-[1.5px] border-claret text-claret hover:bg-claret hover:text-cream";
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold tracking-wide transition-colors ${style} ${className}`}
    >
      <WhatsAppIcon /> {children}
    </a>
  );
}
