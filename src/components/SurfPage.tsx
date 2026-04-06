import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { SurfForecastWidget } from './SurfForecastWidget';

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
            <img 
              src="/thomas-surf.jpg" 
              alt="Thomas Patenay - Surf Instructor" 
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback if image is not uploaded yet
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1526342122811-2a9c8512023d?auto=format&fit=crop&w=800&q=80";
              }}
            />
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
                <span key={i} className="bg-brand-blue/10 text-brand-blue border border-brand-blue/30 text-sm font-bold tracking-wider uppercase px-4 py-2">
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

      {/* Classes Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-brand-sand mb-4">{t.classes.title}</h2>
            <p className="text-lg text-brand-sand/70 max-w-2xl mx-auto">{t.classes.description}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {t.classes.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-carbon p-8 border border-brand-sand/20 hover:border-brand-wood transition-colors"
              >
                <h3 className="text-xl text-brand-sand mb-3">{item.type}</h3>
                <p className="text-brand-sand/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rentals Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl text-brand-sand mb-4">{t.rentals.title}</h2>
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

      {/* Trips Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl text-brand-sand mb-12 text-center">{t.trips.title}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {t.trips.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-brand-carbon border border-brand-sand/20 overflow-hidden hover:border-brand-wood transition-colors"
              >
                <div className="aspect-video relative border-b border-brand-sand/20">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-brand-sand mb-2">{item.name}</h3>
                  <p className="text-brand-sand/70">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Forecast Section */}
      <section className="py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl text-brand-sand mb-4">{t.forecast.title}</h2>
          <p className="text-brand-sand/70 mb-12">{t.forecast.description}</p>
          <SurfForecastWidget />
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
              <img src={src} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
