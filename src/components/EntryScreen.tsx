import { motion } from 'motion/react';
import { Branch, content, Language } from '../data/content';

interface Props {
  language: Language;
  setBranch: (branch: Branch) => void;
}

export function EntryScreen({ language, setBranch }: Props) {
  const t = content[language].entry;

  return (
    <div className="h-[100dvh] w-full flex flex-col md:flex-row relative overflow-hidden bg-gray-900">
      
      {/* Central Title - Positioned absolutely so it floats over the split */}
      <div className="absolute top-12 md:top-16 left-0 right-0 z-20 flex justify-center pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-white tracking-tight drop-shadow-2xl text-center px-4"
        >
          {t.title}
        </motion.h1>
      </div>

      {/* Surf Section (Top on mobile, Left on desktop) */}
      <button
        onClick={() => setBranch('surf')}
        className="group relative flex-1 w-full h-full overflow-hidden focus:outline-none cursor-pointer border-b-2 md:border-b-0 md:border-r-2 border-white/10"
        aria-label="Select Surf"
      >
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center transition-transform duration-1000 md:group-hover:scale-105"></div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 md:group-hover:bg-black/30 transition-colors duration-500"></div>
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-wider drop-shadow-xl transition-transform duration-500 md:group-hover:scale-110 md:group-hover:-translate-y-2">
            {t.surf}
          </h2>
          <span className="mt-4 opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 text-white text-lg font-medium tracking-widest uppercase border-b border-white pb-1">
            {language === 'es' ? 'Explorar' : 'Explore'}
          </span>
        </div>
      </button>

      {/* Foil Section (Bottom on mobile, Right on desktop) */}
      <button
        onClick={() => setBranch('foil')}
        className="group relative flex-1 w-full h-full overflow-hidden focus:outline-none cursor-pointer"
        aria-label="Select Foil"
      >
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1537519646099-335112f03225?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center transition-transform duration-1000 md:group-hover:scale-105"></div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 md:group-hover:bg-black/30 transition-colors duration-500"></div>
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 pb-20 md:pb-6">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-wider drop-shadow-xl transition-transform duration-500 md:group-hover:scale-110 md:group-hover:-translate-y-2">
            {t.foil}
          </h2>
          <span className="mt-4 opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 text-white text-lg font-medium tracking-widest uppercase border-b border-white pb-1">
            {language === 'es' ? 'Explorar' : 'Explore'}
          </span>
        </div>
      </button>

      {/* Fixed Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 bg-black/60 backdrop-blur-md border-t border-white/10 py-4 px-4">
        <div className="max-w-4xl mx-auto flex justify-center items-center gap-6 md:gap-12 text-xs md:text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-white transition-colors">{t.footer.about}</a>
          <a href="#" className="hover:text-white transition-colors">{t.footer.contact}</a>
          <a href="#" className="hover:text-white transition-colors">{t.footer.social}</a>
        </div>
      </footer>

    </div>
  );
}
