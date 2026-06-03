import { Globe } from 'lucide-react';
import { Language } from '../data/content';

interface Props {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export function LanguageSwitcher({ language, setLanguage }: Props) {
  return (
    <div className="flex items-center gap-2 bg-brand-carbon/10 px-3 py-1.5 rounded-full">
      <Globe className="w-4 h-4 text-brand-carbon/65" />
      <button
        onClick={() => setLanguage('es')}
        className={`text-xs font-bold transition-colors ${language === 'es' ? 'text-brand-carbon' : 'text-brand-carbon/45 hover:text-brand-carbon/75'}`}
      >
        ES
      </button>
      <span className="text-brand-carbon/25 text-xs">|</span>
      <button
        onClick={() => setLanguage('en')}
        className={`text-xs font-bold transition-colors ${language === 'en' ? 'text-brand-carbon' : 'text-brand-carbon/45 hover:text-brand-carbon/75'}`}
      >
        EN
      </button>
    </div>
  );
}
