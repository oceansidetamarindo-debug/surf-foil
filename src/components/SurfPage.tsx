import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { SurfForecastWidget } from './SurfForecastWidget';
import { ExtrasSection } from './ExtrasSection';
import { Trophy } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

interface Props {
  language: Language;
}

function BoardIcon({ type, className = "" }: { type: string, className?: string }) {
  const t = type.toLowerCase();
  
  if (t.includes('short')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L10.5 6C9 10 9 16 10.5 20L12 22L13.5 20C15 16 15 10 13.5 6L12 2Z" />
        <line x1="12" y1="2" x2="12" y2="22" strokeWidth="1" opacity="0.4" />
      </svg>
    );
  }
  
  if (t.includes('long')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C10 2 9 4 9 12C9 20 10 21.5 12 22C14 21.5 15 20 15 12C15 4 14 2 12 2Z" />
        <line x1="12" y1="2" x2="12" y2="22" strokeWidth="1" opacity="0.4" />
      </svg>
    );
  }

  // Softboard
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C9 2 8 6 8 12C8 18 9.5 21 12 22C14.5 21 16 18 16 12C16 6 15 2 12 2Z" />
      <line x1="12" y1="2" x2="12" y2="22" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function SurfPage({ language }: Props) {
  const t = content[language].surf;
  const common = content[language].common;

  useSEO({
    title: "Clases de Surf en Tamarindo | Surf Lessons Tamarindo Costa Rica",
    description: language === 'es'
      ? "Clases de surf en Tamarindo. Instructor WSL, campeón nacional 2024 y 2026. Personalizada $100 · Grupal $85. Duchas, lockers y bar en Pangas Restaurant."
      : "Surf lessons in Tamarindo. WSL competitor, national champion 2024 & 2026. Private $100 · Group $85. Showers, lockers and bar at Pangas Restaurant."
  });

  const galleryImages = [
    "https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526342122811-2a9c8512023d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1414490929659-9a12b7e31907?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <div className="bg-brand-carbon text-brand-sand">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-brand-carbon/60"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl text-brand-sand mb-6 font-display font-black tracking-widest uppercase"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-brand-sand/80 font-light"
          >
            {t.hero.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto border-b border-brand-sand/10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-brand-sand font-display uppercase tracking-widest font-black">{common.meetInstructor}</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[3/4] max-w-md mx-auto w-full overflow-hidden bg-brand-carbon border-4 border-brand-wood relative"
          >
            <img 
              src="/thomas-surf.jpg" 
              alt="Thomas Patenay - Surf Instructor" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-3xl md:text-4xl text-brand-sand mb-6 font-bold">{t.instructor.name}</h3>
            <div className="flex flex-col items-start gap-3 mb-8">
              {t.instructor.badges.map((badge, i) => (
                <div key={i} className="flex items-center gap-3 bg-brand-carbon border border-brand-sand/20 px-4 py-3 w-full">
                  <Trophy className="w-5 h-5 text-brand-wood flex-shrink-0" />
                  <span className="text-sm font-bold tracking-wider uppercase text-brand-sand/90">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
            <div className="text-lg text-brand-sand/80 leading-relaxed space-y-4">
              {t.instructor.bio.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Classes Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.classes.title}</h2>
            <p className="text-lg text-brand-sand/70 max-w-2xl mx-auto">{t.classes.description}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {t.classes.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-carbon border border-brand-sand/20 flex flex-col h-full"
              >
                <div className="p-8 border-b border-brand-sand/10 bg-brand-sand/5">
                  <h3 className="text-2xl font-bold tracking-wider uppercase text-brand-sand mb-2">{item.type}</h3>
                  <p className="text-brand-sand/70 text-sm uppercase tracking-widest mb-6">{item.subtitle}</p>
                  <div className="text-3xl font-bold text-brand-wood mb-4">{item.price}</div>
                  <p className="text-brand-sand/80 italic">"{item.desc}"</p>
                </div>
                <div className="p-8 flex-grow">
                  <ul className="space-y-3">
                    {item.features?.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-brand-sand/80">
                        <svg className="w-5 h-5 text-brand-wood flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.packages.title}</h2>
            <p className="text-lg text-brand-sand/70 max-w-2xl mx-auto">{t.packages.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {t.packages.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-wood transition-colors flex flex-col h-full"
              >
                <h3 className="text-xl font-bold tracking-wider uppercase text-brand-sand mb-4">{item.name}</h3>
                <p className="text-brand-sand/70 mb-8 flex-grow">{item.desc}</p>
                <div className="pt-4 border-t border-brand-sand/10">
                  <span className="text-brand-wood text-sm font-bold tracking-wider uppercase">{item.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rentals Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.rentals.title}</h2>
          <p className="text-brand-sand/70 mb-12">{t.rentals.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.rentals.items.map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-wood transition-colors flex flex-col items-center justify-center gap-4 group cursor-default"
              >
                <div className="w-16 h-16 border border-brand-sand/20 flex items-center justify-center group-hover:border-brand-wood transition-colors">
                  <BoardIcon type={item.type} className="w-8 h-8 text-brand-sand group-hover:text-brand-wood transition-colors" />
                </div>
                <span className="font-bold tracking-wider uppercase text-lg text-brand-sand">{item.type}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extras Section */}
      <ExtrasSection language={language} />

      {/* Forecast Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.forecast.title}</h2>
          <p className="text-brand-sand/70 mb-12">{t.forecast.description}</p>
          <SurfForecastWidget />
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl text-brand-sand mb-12 text-center font-display uppercase tracking-widest font-black">{common.gallery}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-square overflow-hidden border border-brand-sand/20"
            >
              <img src={src} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover md:grayscale md:hover:grayscale-0 md:hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
