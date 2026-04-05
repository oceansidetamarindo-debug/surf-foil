import { Globe } from 'lucide-react';
import { Language } from '../data/content';

interface Props {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export function LanguageSwitcher({ language, setLanguage }: Props) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
      <Globe className="w-4 h-4 text-gray-500" />
      <button
        onClick={() => setLanguage('es')}
        className={`text-xs font-bold transition-colors ${language === 'es' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        ES
      </button>
      <span className="text-gray-300 text-xs">|</span>
      <button
        onClick={() => setLanguage('en')}
        className={`text-xs font-bold transition-colors ${language === 'en' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        EN
      </button>
    </div>
  );
}
