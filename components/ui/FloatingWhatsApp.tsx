import WhatsAppIcon from "./WhatsAppIcon";
import { enquiryMessages, whatsappUrl } from "@/lib/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(enquiryMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Oriri Properties on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-soft hover:bg-[#1ebe5a] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}
