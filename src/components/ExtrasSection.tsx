import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Baby, Camera, Umbrella, Waves } from 'lucide-react';

interface Props {
  language: Language;
  variant?: 'surf' | 'foil';
}

export function ExtrasSection({ language, variant = 'surf' }: Props) {
  const t = content[language].extras;
  const services = variant === 'foil' ? t.foilItems : t.items;
  const accent = variant === 'foil'
    ? {
        border: 'border-brand-teal',
        text: 'text-brand-teal',
        bg: 'bg-brand-teal',
        hoverBg: 'hover:bg-brand-teal/80'
      }
    : {
        border: 'border-brand-wood',
        text: 'text-brand-wood',
        bg: 'bg-brand-wood',
        hoverBg: 'hover:bg-brand-wood/80'
      };
  
  const [selectedExtras, setSelectedExtras] = useState<number[]>([]);

  const toggleExtra = (index: number) => {
    setSelectedExtras(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleWhatsAppClick = () => {
    const selectedNames = selectedExtras.map(i => services[i].name).join(', ');
    const message = language === 'es'
      ? `Hola! Me gustaría consultar por un paquete con estos extras: ${selectedNames || 'Personaliza tu experiencia'}`
      : `Hi! I would like to ask about a package with these extras: ${selectedNames || 'Customize my experience'}`;
    window.open(`https://wa.me/50671961637?text=${encodeURIComponent(message)}`, '_blank');
  };

  const icons = variant === 'foil'
    ? [Baby, Umbrella, Camera, Waves]
    : [Baby, Umbrella, Camera];
  const serviceImages = variant === 'foil'
    ? ["/ni%C3%B1era.jpg", "/beachacces.jpg", "/gallery%204.jpg", "/foilhome.jpg"]
    : ["/ni%C3%B1era.jpg", "/beachacces.jpg", "/gallery%204.jpg"];
  const gridClass = services.length === 3
    ? "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12";

  return (
    <section id="personaliza-experiencia" className="scroll-mt-24 py-20 px-4 border-b border-brand-sand/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.title}</h2>
        </div>
        
        <div className={gridClass}>
          {services.map((item, index) => {
            const isSelected = selectedExtras.includes(index);
            const Icon = icons[index];
            const image = serviceImages[index];
            return (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleExtra(index)}
                className={`group relative min-h-[260px] overflow-hidden text-left p-6 border transition-all duration-300 flex flex-col h-full ${
                  isSelected 
                    ? `bg-brand-carbon ${accent.border}` 
                    : 'bg-brand-carbon border-brand-sand/25 hover:border-brand-sand/60'
                }`}
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
                    isSelected ? 'opacity-75' : 'opacity-55 group-hover:opacity-70'
                  }`}
                />
                <div className={`absolute inset-0 transition-colors ${
                  isSelected ? 'bg-brand-carbon/25' : 'bg-brand-carbon/35'
                }`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-carbon via-brand-carbon/60 to-brand-carbon/10"></div>

                <div className="relative z-10 flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-3">
                    <Icon className={`w-6 h-6 ${isSelected ? accent.text : 'text-brand-sand/70'}`} />
                    <h3 className={`text-lg font-bold tracking-wider uppercase ${isSelected ? accent.text : 'text-brand-sand'}`}>
                      {item.name}
                    </h3>
                  </div>
                  <div className={`w-6 h-6 border flex items-center justify-center transition-colors flex-shrink-0 ${
                    isSelected ? `${accent.bg} ${accent.border}` : 'border-brand-sand/50'
                  }`}>
                    {isSelected && (
                      <svg className="w-4 h-4 text-brand-carbon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <p className="relative z-10 text-brand-sand/80 text-sm mb-4 flex-grow">{item.desc}</p>
                <span className="relative z-10 text-xs font-bold uppercase tracking-wider text-brand-sand/60">
                  {item.price}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="text-center">
          <button 
            onClick={handleWhatsAppClick}
            className={`inline-flex items-center justify-center ${accent.bg} ${accent.hoverBg} text-brand-carbon font-bold uppercase tracking-wider py-4 px-8 transition-colors`}
          >
            {t.button}
          </button>
        </div>
      </div>
    </section>
  );
}
