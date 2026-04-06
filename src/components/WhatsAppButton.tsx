import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const phoneNumber = "1234567890"; // Replace with actual number
  const message = "Hola! Me gustaría obtener más información."; // Default message
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-50 bg-brand-wood text-brand-carbon p-4 rounded-none border border-brand-sand/20 shadow-lg hover:bg-brand-sand hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute right-full mr-4 bg-brand-carbon border border-brand-sand/20 text-brand-sand px-3 py-1 text-sm font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        ¡Escríbenos!
      </span>
    </a>
  );
}
