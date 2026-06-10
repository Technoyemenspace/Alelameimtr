import { MessageCircle } from "lucide-react";
import { buildWhatsappLink } from "@/lib/whatsapp";

export function WhatsappFloat() {
  return (
    <a
      href={buildWhatsappLink("مرحباً، أرغب بالاستفسار عن خدماتكم.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر الواتساب"
      className="fixed bottom-5 left-5 z-40 group flex items-center gap-3 bg-[var(--whatsapp)] text-white pl-4 pr-3 py-3 rounded-full shadow-2xl hover:scale-105 transition-transform"
    >
      <MessageCircle className="size-6" />
      <span className="hidden sm:inline text-sm font-semibold">تواصل معنا الآن</span>
    </a>
  );
}
