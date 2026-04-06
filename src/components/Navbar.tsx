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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-carbon/90 backdrop-blur-md border-b border-brand-teal/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo / Home Button */}
        <button 
          onClick={() => setBranch(null)}
          className="flex items-center gap-3 font-display font-black text-xl md:text-2xl tracking-widest text-brand-sand hover:text-brand-wood transition-colors uppercase"
        >
          <img 
            src="/logo.png" 
            alt="Surf-Foil Logo" 
            className="w-14 h-14 md:w-16 md:h-16 object-contain rounded-full"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=SF&background=9B6616&color=191A16&rounded=true";
            }}
          />
          <span className="hidden sm:block">SURF-FOIL</span>
        </button>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 md:gap-4">
          <button 
            onClick={() => setBranch(null)}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors uppercase tracking-wider ${branch === null ? 'bg-white/10 text-brand-sand' : 'text-brand-sand/70 hover:bg-white/5 hover:text-brand-sand'}`}
          >
            {t.home}
          </button>
          <button 
            onClick={() => setBranch('surf')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors uppercase tracking-wider ${branch === 'surf' ? 'bg-brand-blue/20 text-brand-blue' : 'text-brand-sand/70 hover:bg-white/5 hover:text-brand-sand'}`}
          >
            {t.surf}
          </button>
          <button 
            onClick={() => setBranch('foil')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors uppercase tracking-wider ${branch === 'foil' ? 'bg-brand-teal/20 text-brand-teal' : 'text-brand-sand/70 hover:bg-white/5 hover:text-brand-sand'}`}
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
