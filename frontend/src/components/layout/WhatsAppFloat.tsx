import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const cleanNumber = whatsappNumber.replace(/\D/g, "") || "919820000000";
  const text = encodeURIComponent(
    "Hello MEHKAM LUXE, I'd like to enquire about a bespoke fragrance experience."
  );
  const href = `https://wa.me/${cleanNumber}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MEHKAM LUXE on WhatsApp"
      className="flex fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 h-10 w-10 md:h-13 md:w-13 items-center justify-center rounded-full bg-charcoal text-cream border border-gold/70 shadow-xl transition-all duration-300 hover:bg-gold hover:text-charcoal hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
    </a>
  );
}
