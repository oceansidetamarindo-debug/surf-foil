import { content, Language } from '../data/content';
import { motion } from 'motion/react';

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
            className="text-5xl md:text-7xl text-brand-sand mb-6"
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
          <h2 className="text-3xl md:text-4xl text-brand-sand">{common.meetInstructor}</h2>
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
            <h3 className="text-3xl md:text-4xl text-brand-sand mb-6">{t.instructor.name}</h3>
            <div className="flex flex-col items-start gap-3 mb-8">
              {t.instructor.badges.map((badge, i) => (
                <span key={i} className="bg-brand-teal/10 text-brand-teal border border-brand-teal/30 text-sm font-bold tracking-wider uppercase px-4 py-2">
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-lg text-brand-sand/80 leading-relaxed italic border-l-4 border-brand-wood pl-6 py-2">
              "{t.instructor.bio}"
            </p>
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
            <h2 className="text-3xl md:text-4xl text-brand-sand mb-4">{t.classes.title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {t.classes.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-wood transition-colors flex flex-col"
              >
                <h3 className="text-xl text-brand-sand mb-3">{item.type}</h3>
                <p className="text-brand-sand/70 mb-6 flex-grow">{item.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {item.badges.map((badge, i) => (
                    <span key={i} className="border border-brand-sand/20 text-brand-sand/70 text-xs px-2 py-1 uppercase tracking-wider font-bold">
                      {badge}
                    </span>
                  ))}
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
            <h2 className="text-3xl text-brand-sand mb-4">{t.rentals.title}</h2>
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
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-wood transition-colors flex flex-col items-center justify-center gap-4 group cursor-default"
              >
                <div className="w-16 h-16 border border-brand-sand/20 flex items-center justify-center group-hover:border-brand-wood transition-colors">
                  <FoilIcon type={item.type} className="w-8 h-8 text-brand-sand group-hover:text-brand-wood transition-colors" />
                </div>
                <span className="font-bold tracking-wider uppercase text-lg text-brand-sand">{item.type}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl text-brand-sand mb-12 text-center">{common.gallery}</h2>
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
