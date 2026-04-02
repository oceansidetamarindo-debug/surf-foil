import { motion } from 'motion/react';
import { Branch, content, Language } from '../data/content';

interface Props {
  language: Language;
  setBranch: (branch: Branch) => void;
}

export function EntryScreen({ language, setBranch }: Props) {
  const t = content[language].entry;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden">
      {/* Background split */}
      <div className="absolute inset-0 flex">
        <div className="w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20 transition-opacity hover:opacity-40"></div>
        <div className="w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1537519646099-335112f03225?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20 transition-opacity hover:opacity-40"></div>
      </div>

      <div className="relative z-10 text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight"
        >
          {t.title}
        </motion.h1>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row gap-6 w-full max-w-4xl px-6">
        <motion.button
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setBranch('surf')}
          onTap={() => setBranch('surf')}
          className="flex-1 w-full h-64 md:h-96 relative rounded-2xl overflow-hidden group shadow-xl touch-manipulation cursor-pointer"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110 pointer-events-none"></div>
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none"></div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wider">{t.surf}</h2>
          </div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setBranch('foil')}
          onTap={() => setBranch('foil')}
          className="flex-1 w-full h-64 md:h-96 relative rounded-2xl overflow-hidden group shadow-xl touch-manipulation cursor-pointer"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1537519646099-335112f03225?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110 pointer-events-none"></div>
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none"></div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wider">{t.foil}</h2>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
