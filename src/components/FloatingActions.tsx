import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';

export function FloatingActions() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Gold Gym! I am interested in joining your gym. Please share the membership details.',
  );

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 z-30 flex flex-col gap-2.5"
    >
      {/* Floating Call Now Button */}
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label={`Call Gold Gym at ${BUSINESS_INFO.phoneDisplay}`}
        title={`Call ${BUSINESS_INFO.phoneDisplay}`}
        className="w-12 h-12 bg-[#151515]/95 border border-[#D4AF37]/60 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080808] shadow-lg flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gold Gym on WhatsApp"
        title="Chat on WhatsApp"
        className="w-12 h-12 bg-[#25D366] text-[#080808] hover:bg-[#2ee574] shadow-lg flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
      >
        <MessageCircle className="w-5 h-5 fill-current" aria-hidden="true" />
      </a>
    </div>
  );
}
