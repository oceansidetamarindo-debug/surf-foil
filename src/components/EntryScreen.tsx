import { motion } from 'motion/react';
import { Branch, content, Language } from '../data/content';
import { useSEO } from '../hooks/useSEO';

interface Props {
  language: Language;
  setBranch: (branch: Branch) => void;
}

export function EntryScreen({ language, setBranch }: Props) {
  const t = content[language].entry;

  useSEO({
    title: "Ocean Side Tamarindo | Clases de Surf y Foil en Costa Rica",
    description: language === 'es' 
      ? "Escuela de surf y foil en Tamarindo. Clases personalizadas y grupales con Tomás Pathenay, campeón nacional y latinoamericano. Instalaciones completas en Pangas Restaurant, frente al mar."
      : "Surf and foil school in Tamarindo, Costa Rica. Private and group lessons with Tomás Pathenay, national and Latin American surf champion. Full beachfront facilities at Pangas Restaurant."
  });

  return (
    <div className="h-full w-full flex flex-col md:flex-row relative overflow-hidden bg-brand-carbon">
      
      {/* Central Title - Positioned absolutely so it floats over the split */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 md:top-auto md:bottom-10 md:translate-y-0 z-20 flex justify-center pointer-events-none px-3 sm:px-5">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-fit max-w-[min(88vw,34rem)] bg-brand-carbon/90 backdrop-blur-md border border-brand-sand/20 shadow-2xl px-4 py-3 md:px-5 md:py-3 text-center font-display font-black text-brand-sand text-[clamp(0.9rem,3.6vw,1.6rem)] md:text-[1.35rem] leading-tight tracking-[0.12em] sm:tracking-[0.16em] uppercase text-balance"
        >
          {t.title}
        </motion.h1>
      </div>

      {/* Surf Section (Top on mobile, Left on desktop) */}
      <button
        onClick={() => setBranch('surf')}
        className="group relative flex-1 w-full h-full overflow-hidden focus:outline-none cursor-pointer border-b-2 md:border-b-0 md:border-r-2 border-brand-sand/10"
        aria-label="Select Surf"
      >
        {/* Background Image */}
        <img 
          src="/surfhome.jpeg" 
          alt={content[language].seo.alt.heroSurf}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 md:group-hover:scale-105" 
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-brand-carbon/60 md:group-hover:bg-brand-carbon/40 transition-colors duration-500"></div>
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
          <h2 className="text-6xl md:text-8xl font-display font-black text-brand-sand tracking-widest uppercase transition-transform duration-500 md:group-hover:scale-110 md:group-hover:-translate-y-2">
            {t.surf}
          </h2>
          <span className="mt-6 opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 text-brand-wood text-lg font-bold tracking-widest uppercase border-b-2 border-brand-wood pb-1">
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
        <img 
          src="/foilhome.jpg" 
          alt={content[language].seo.alt.heroFoil}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 md:group-hover:scale-105" 
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-brand-carbon/60 md:group-hover:bg-brand-carbon/40 transition-colors duration-500"></div>
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
          <h2 className="text-6xl md:text-8xl font-display font-black text-brand-sand tracking-widest uppercase transition-transform duration-500 md:group-hover:scale-110 md:group-hover:-translate-y-2">
            {t.foil}
          </h2>
          <span className="mt-6 opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 text-brand-teal text-lg font-bold tracking-widest uppercase border-b-2 border-brand-teal pb-1">
            {language === 'es' ? 'Explorar' : 'Explore'}
          </span>
        </div>
      </button>

    </div>
  );
}
