import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/site";

/** Discreet floating WhatsApp shortcut. Small on purpose: the photography leads. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuss your project on WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 flex h-12 items-center justify-center gap-3 border border-ivory/25 bg-charcoal px-[13px] text-ivory transition-colors duration-500 hover:bg-ink-soft sm:px-5"
    >
      <MessageCircle size={20} strokeWidth={1.25} aria-hidden="true" />
      <span className="hidden text-[11px] font-medium uppercase tracking-label sm:inline">Discuss your project</span>
    </a>
  );
}
