import { Instagram, MapPin } from 'lucide-react';
import { content, Language } from '../data/content';

interface Props {
  language: Language;
}

export function Footer({ language }: Props) {
  const t = content[language].footer;

  return (
    <footer className="bg-brand-carbon text-brand-sand pt-16 pb-8 px-4 border-t border-brand-sand/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 mb-12">
        
        {/* Block 1: About */}
        <div>
          <h3 className="text-xl font-display uppercase tracking-widest font-black mb-4">{t.aboutTitle}</h3>
          <p className="text-brand-sand/70 text-sm leading-relaxed">
            {t.aboutText}
          </p>
        </div>

        {/* Block 2: Contact & Map */}
        <div>
          <h3 className="text-xl font-display uppercase tracking-widest font-black mb-4">{t.contactTitle}</h3>
          <div className="bg-brand-carbon border border-brand-sand/20 overflow-hidden h-48 mb-4 relative flex items-center justify-center group">
            <iframe 
              src="https://maps.google.com/maps?q=KT+foil+y+surf+Costa+Rica&t=&z=13&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 md:grayscale md:hover:grayscale-0 transition-all duration-500"
              title="Google Maps Location"
            ></iframe>
          </div>
          <a 
            href="https://wa.me/1234567890" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full bg-brand-wood hover:bg-brand-wood/80 text-brand-carbon font-bold uppercase tracking-wider py-3 px-4 transition-colors"
          >
            {t.whatsappBtn}
          </a>
        </div>

        {/* Block 3: Social */}
        <div>
          <h3 className="text-xl font-display uppercase tracking-widest font-black mb-4">{t.socialTitle}</h3>
          <div className="flex gap-4">
            <a 
              href="#" 
              className="w-12 h-12 border border-brand-sand/20 hover:border-brand-wood hover:bg-brand-wood flex items-center justify-center transition-all group"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-brand-sand/70 group-hover:text-brand-carbon transition-colors" />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto pt-8 border-t border-brand-sand/10 text-center text-brand-sand/50 text-sm uppercase tracking-wider">
        {t.copyright}
      </div>
    </footer>
  );
}
