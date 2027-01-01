import { useRouterState } from "@tanstack/react-router";
import { useSettings } from "@/lib/queries";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const { data: s } = useSettings();
  const raw = s?.contact_whatsapp || s?.contact_phone;
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (!raw || path.startsWith("/product/")) return null;
  const href = `https://wa.me/${raw.replace(/[^\d]/g, "")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="pa-chat group fixed right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-5px_rgba(37,211,102,0.6)] transition hover:scale-110 bottom-[calc(env(safe-area-inset-bottom)+80px)] md:bottom-6 md:right-6"
    >
      <MessageCircle size={26} className="relative" />
    </a>
  );
}
