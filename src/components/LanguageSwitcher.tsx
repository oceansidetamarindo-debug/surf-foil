import { Globe } from 'lucide-react';
import { Language } from '../data/content';

interface Props {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export function LanguageSwitcher({ language, setLanguage }: Props) {
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-2 rounded-full shadow-sm border border-gray-100">
      <Globe className="w-4 h-4 text-gray-600" />
      <button
        onClick={() => setLanguage('es')}
        className={`text-sm font-medium transition-colors ${language === 'es' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        ES
      </button>
      <span className="text-gray-300">|</span>
      <button
        onClick={() => setLanguage('en')}
        className={`text-sm font-medium transition-colors ${language === 'en' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        EN
      </button>
    </div>
  );
}
