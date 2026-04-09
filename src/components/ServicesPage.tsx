import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { useSEO } from '../hooks/useSEO';
import { Flower2, Baby, Martini, Droplets, Lock, Umbrella } from 'lucide-react';

interface Props {
  language: Language;
}

export function ServicesPage({ language }: Props) {
  const t = content[language].services;

  useSEO({
    title: "Otros Servicios | Surf & Foil Academy Tamarindo",
    description: language === 'es'
      ? "Descubre otros servicios como masajes, niñera, cocktails y brunch en Pangas Restaurant."
      : "Discover other services like massages, nanny, cocktails and brunch at Pangas Restaurant."
  });

  const icons = [Flower2, Baby, Martini, Droplets, Lock, Umbrella];

  return (
    <div className="bg-brand-carbon text-brand-sand min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-black tracking-widest uppercase mb-16 text-center"
        >
          {t.title}
        </motion.h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-wood transition-colors flex flex-col h-full"
              >
                <div className="w-12 h-12 bg-brand-sand/5 border border-brand-sand/10 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-brand-wood" />
                </div>
                <h3 className="text-2xl font-bold tracking-wider uppercase text-brand-sand mb-4">{item.name}</h3>
                <p className="text-brand-sand/70 mb-8 flex-grow leading-relaxed">{item.desc}</p>
                <div className="mt-auto pt-4 border-t border-brand-sand/10">
                  <span className="text-brand-wood font-bold tracking-wider uppercase text-sm">
                    {item.price}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
