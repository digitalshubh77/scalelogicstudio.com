import { WhatsAppIcon } from "@/components/ui/Icons";
import { WHATSAPP_URL } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] right-4 z-[55] grid h-13 w-13 place-items-center rounded-full bg-[#1fa855] text-white shadow-[0_6px_20px_rgba(13,18,32,0.25)] transition-colors hover:bg-[#178544] md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
