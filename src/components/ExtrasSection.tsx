import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Flower2, Baby, Martini, Droplets, Lock, Umbrella } from 'lucide-react';

interface Props {
  language: Language;
}

export function ExtrasSection({ language }: Props) {
  const t = content[language].extras;
  const services = content[language].services.items;
  
  const [selectedExtras, setSelectedExtras] = useState<number[]>([]);

  const toggleExtra = (index: number) => {
    setSelectedExtras(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleWhatsAppClick = () => {
    const selectedNames = selectedExtras.map(i => services[i].name).join(', ');
    const message = `Hola! Me gustaría consultar por un paquete con los siguientes extras: ${selectedNames}`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  const icons = [Flower2, Baby, Martini, Droplets, Lock, Umbrella];

  return (
    <section className="py-20 px-4 border-b border-brand-sand/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.title}</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {services.map((item, index) => {
            const isSelected = selectedExtras.includes(index);
            const Icon = icons[index];
            return (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleExtra(index)}
                className={`text-left p-6 border transition-all duration-300 flex flex-col h-full ${
                  isSelected 
                    ? 'bg-brand-wood/10 border-brand-wood' 
                    : 'bg-brand-carbon border-brand-sand/20 hover:border-brand-sand/50'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-3">
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-brand-wood' : 'text-brand-sand/70'}`} />
                    <h3 className={`text-lg font-bold tracking-wider uppercase ${isSelected ? 'text-brand-wood' : 'text-brand-sand'}`}>
                      {item.name}
                    </h3>
                  </div>
                  <div className={`w-6 h-6 border flex items-center justify-center transition-colors flex-shrink-0 ${
                    isSelected ? 'bg-brand-wood border-brand-wood' : 'border-brand-sand/50'
                  }`}>
                    {isSelected && (
                      <svg className="w-4 h-4 text-brand-carbon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <p className="text-brand-sand/70 text-sm mb-4 flex-grow">{item.desc}</p>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-sand/50">
                  {item.price}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="text-center">
          <button 
            onClick={handleWhatsAppClick}
            className="inline-flex items-center justify-center bg-brand-wood hover:bg-brand-wood/80 text-brand-carbon font-bold uppercase tracking-wider py-4 px-8 transition-colors"
          >
            {t.button}
          </button>
        </div>
      </div>
    </section>
  );
}
