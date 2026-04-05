import { Instagram, MapPin } from 'lucide-react';
import { content, Language } from '../data/content';

interface Props {
  language: Language;
}

export function Footer({ language }: Props) {
  const t = content[language].footer;

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 mb-12">
        
        {/* Block 1: About */}
        <div>
          <h3 className="text-xl font-bold mb-4">{t.aboutTitle}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            {t.aboutText}
          </p>
        </div>

        {/* Block 2: Contact & Map */}
        <div>
          <h3 className="text-xl font-bold mb-4">{t.contactTitle}</h3>
          <div className="bg-gray-800 rounded-lg overflow-hidden h-48 mb-4 relative flex items-center justify-center">
            {/* Google Maps Placeholder */}
            <div className="absolute inset-0 bg-gray-800 flex flex-col items-center justify-center text-gray-500">
              <MapPin className="w-8 h-8 mb-2 opacity-50" />
              <span className="text-sm">[Google Maps Widget Placeholder]</span>
            </div>
          </div>
          <a 
            href="https://wa.me/1234567890" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            {t.whatsappBtn}
          </a>
        </div>

        {/* Block 3: Social */}
        <div>
          <h3 className="text-xl font-bold mb-4">{t.socialTitle}</h3>
          <div className="flex gap-4">
            <a 
              href="#" 
              className="w-12 h-12 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors group"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        {t.copyright}
      </div>
    </footer>
  );
}
