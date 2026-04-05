import { Branch, content, Language } from '../data/content';
import { LanguageSwitcher } from './LanguageSwitcher';

interface Props {
  language: Language;
  setLanguage: (lang: Language) => void;
  branch: Branch;
  setBranch: (branch: Branch) => void;
}

export function Navbar({ language, setLanguage, branch, setBranch }: Props) {
  const t = content[language].nav;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo / Home Button */}
        <button 
          onClick={() => setBranch(null)}
          className="flex items-center gap-2 font-bold text-xl tracking-tighter text-gray-900 hover:text-blue-600 transition-colors"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            S&F
          </div>
          <span className="hidden sm:block">Academy</span>
        </button>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 md:gap-4">
          <button 
            onClick={() => setBranch(null)}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${branch === null ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            {t.home}
          </button>
          <button 
            onClick={() => setBranch('surf')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${branch === 'surf' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            {t.surf}
          </button>
          <button 
            onClick={() => setBranch('foil')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${branch === 'foil' ? 'bg-teal-50 text-teal-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            {t.foil}
          </button>
        </div>

        {/* Language Switcher */}
        <div className="relative">
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
        </div>
      </div>
    </nav>
  );
}
