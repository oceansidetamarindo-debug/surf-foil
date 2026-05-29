import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { useSEO } from '../hooks/useSEO';
import { Baby, Camera, Flower2, Lock, Martini, PersonStanding, Umbrella } from 'lucide-react';

interface Props {
  language: Language;
}

export function ServicesPage({ language }: Props) {
  const t = content[language].services;

  useSEO({
    title: "Otros Servicios | Ocean Side Tamarindo",
    description: language === 'es'
      ? "Descubre otros servicios como masajes, niñera, cocktails, fotos, video y yoga en Tamarindo."
      : "Discover other services like massages, nanny, cocktails, photo, video and yoga in Tamarindo."
  });

  const icons = [Flower2, Baby, Martini, Lock, Umbrella, Camera, PersonStanding];
  const serviceImages = [
    "/masajes.jpg",
    "/ni%C3%B1era.jpg",
    "/gallery%203.jpg",
    "/lockers.jpg",
    "/beachacces.jpg",
    "/gallery%204.jpg",
    "/surfhome.jpeg"
  ];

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
            const image = serviceImages[index];
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative min-h-[340px] overflow-hidden bg-brand-carbon p-8 border border-brand-sand/25 hover:border-brand-wood transition-colors flex flex-col h-full"
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-brand-carbon/35"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-carbon via-brand-carbon/55 to-brand-carbon/10"></div>

                <div className="relative z-10 w-12 h-12 bg-brand-carbon/55 border border-brand-sand/25 flex items-center justify-center mb-6 backdrop-blur-sm">
                  <Icon className="w-6 h-6 text-brand-wood" />
                </div>
                <h3 className="relative z-10 text-2xl font-bold tracking-wider uppercase text-brand-sand mb-4">{item.name}</h3>
                <p className="relative z-10 text-brand-sand/80 mb-8 flex-grow leading-relaxed">{item.desc}</p>
                <div className="relative z-10 mt-auto pt-4 border-t border-brand-sand/20">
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
