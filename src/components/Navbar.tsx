import { Branch, content, Language } from '../data/content';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface Props {
  language: Language;
  setLanguage: (lang: Language) => void;
  branch: Branch;
  setBranch: (branch: Branch) => void;
}

export function Navbar({ language, setLanguage, branch, setBranch }: Props) {
  const t = content[language].nav;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: null, label: t.home },
    { id: 'surf', label: t.surf },
    { id: 'foil', label: t.foil },
    { id: 'about', label: t.about },
    { id: 'services', label: t.services },
    { id: 'contact', label: t.contact, isContact: true }
  ];

  const handleNavClick = (id: Branch | 'contact') => {
    if (id === 'contact') {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } else {
      setBranch(id as Branch);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-carbon/90 backdrop-blur-md border-b border-brand-teal/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo / Home Button */}
        <button 
          onClick={() => handleNavClick(null)}
          className="flex items-center z-50"
          aria-label="Ocean Side home"
        >
          <img 
            src="/logo.png" 
            alt={content[language].seo.alt.logo} 
            className="h-14 w-32 sm:w-36 md:w-40 object-contain bg-brand-sand rounded-sm px-2 py-1 shadow-sm"
          />
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-4">
          {navLinks.map((link) => (
            <button 
              key={link.id || 'home'}
              onClick={() => handleNavClick(link.id as any)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors uppercase tracking-wider ${branch === link.id && !link.isContact ? 'bg-white/10 text-brand-sand' : 'text-brand-sand/70 hover:bg-white/5 hover:text-brand-sand'}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Language Switcher & Mobile Toggle */}
        <div className="flex items-center gap-4 z-50">
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
          
          <button 
            className="lg:hidden text-brand-sand p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-0 right-0 bg-brand-carbon border-b border-brand-teal/20 shadow-lg"
          >
            <div className="flex flex-col px-4 py-6 gap-4">
              {navLinks.map((link) => (
                <button 
                  key={link.id || 'home'}
                  onClick={() => handleNavClick(link.id as any)}
                  className={`text-left px-4 py-3 rounded-md text-lg font-medium transition-colors uppercase tracking-wider ${branch === link.id && !link.isContact ? 'bg-white/10 text-brand-sand' : 'text-brand-sand/70 hover:bg-white/5 hover:text-brand-sand'}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
