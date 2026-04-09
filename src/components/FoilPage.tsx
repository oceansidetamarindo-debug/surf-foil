import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { ExtrasSection } from './ExtrasSection';
import { Trophy } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

interface Props {
  language: Language;
}

function FoilIcon({ type, className = "" }: { type: string, className?: string }) {
  const t = type.toLowerCase();
  
  if (t.includes('tabla') || t.includes('board')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12C4 9 6 10 12 10C18 10 20 10 20 12C20 14 18 14 12 14C6 14 4 15 4 12Z" />
      </svg>
    );
  }
  
  if (t.includes('foil') && !t.includes('completo') && !t.includes('setup')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="6" x2="12" y2="18" />
        <path d="M7 18L17 18L15 21L9 21Z" />
        <line x1="10" y1="6" x2="14" y2="6" />
      </svg>
    );
  }

  // Complete Setup
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8C4 5 6 6 12 6C18 6 20 6 20 8C20 10 18 10 12 10C6 10 4 11 4 8Z" />
      <line x1="12" y1="10" x2="12" y2="18" />
      <path d="M7 18L17 18L15 21L9 21Z" />
    </svg>
  );
}

export function FoilPage({ language }: Props) {
  const t = content[language].foil;
  const common = content[language].common;

  useSEO({
    title: "Clases de Foil en Tamarindo | Foil & E-Foil Lessons Costa Rica",
    description: language === 'es'
      ? "Clases de foil surf y e-foil en Tamarindo. Sin experiencia previa. Equipos KT. Instructor con base en surf de alto rendimiento WSL. Desde $250."
      : "Foil surf and e-foil lessons in Tamarindo, Costa Rica. No prior experience needed. KT equipment. WSL high-performance surf instructor. From $250."
  });

  const galleryImages = [
    "https://images.unsplash.com/photo-1537519646099-335112f03225?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1627844642677-8b3482129188?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <div className="bg-brand-carbon text-brand-sand">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1537519646099-335112f03225?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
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
            <div className="absolute inset-0 flex items-center justify-center text-brand-sand/50 text-center px-4">
              [Foto vertical de Thomas en foil - Pendiente]
            </div>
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
                  <Trophy className="w-5 h-5 text-brand-teal flex-shrink-0" />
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

      {/* Intro Section */}
      <section className="py-12 px-4 bg-brand-teal/10 border-b border-brand-sand/10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl text-brand-sand leading-relaxed font-medium">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Classes Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.classes.title}</h2>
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
                  <div className="text-3xl font-bold text-brand-teal mb-4">{item.price}</div>
                  {item.desc && <p className="text-brand-sand/80 italic">"{item.desc}"</p>}
                </div>
                {item.features && item.features.length > 0 && (
                  <div className="p-8 flex-grow">
                    <ul className="space-y-3">
                      {item.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-brand-sand/80">
                          <svg className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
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
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-teal transition-colors flex flex-col h-full"
              >
                <h3 className="text-xl font-bold tracking-wider uppercase text-brand-sand mb-4">{item.name}</h3>
                <p className="text-brand-sand/70 mb-8 flex-grow">{item.desc}</p>
                <div className="pt-4 border-t border-brand-sand/10">
                  <span className="text-brand-teal text-sm font-bold tracking-wider uppercase">{item.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rentals Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-brand-sand mb-4 font-display uppercase tracking-widest font-black">{t.rentals.title}</h2>
            <p className="text-brand-sand/70 mb-4">{t.rentals.description}</p>
            <div className="bg-brand-blue/10 border border-brand-blue/30 text-brand-blue p-4 text-sm inline-block font-bold tracking-wide">
              {t.rentals.note}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.rentals.items.map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-teal transition-colors flex flex-col items-center justify-center gap-4 group cursor-default"
              >
                <div className="w-16 h-16 border border-brand-sand/20 flex items-center justify-center group-hover:border-brand-teal transition-colors">
                  <FoilIcon type={item.type} className="w-8 h-8 text-brand-sand group-hover:text-brand-teal transition-colors" />
                </div>
                <span className="font-bold tracking-wider uppercase text-lg text-brand-sand">{item.type}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extras Section */}
      <ExtrasSection language={language} />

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
