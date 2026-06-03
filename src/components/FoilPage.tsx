import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { ExtrasSection } from './ExtrasSection';
import { Trophy } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { GalleryLightbox } from './GalleryLightbox';
import { SurfForecastWidget } from './SurfForecastWidget';
import { PackageCards } from './PackageCards';

interface Props {
  language: Language;
}

export function FoilPage({ language }: Props) {
  const t = content[language].foil;
  const common = content[language].common;
  const seo = content[language].seo.alt;

  useSEO({
    title: "Clases de Foil en Tamarindo | Foil Lessons Costa Rica",
    description: language === 'es'
      ? "Clases de foil surf en Tamarindo. Sin experiencia previa. Equipos KT. Instructor con base en surf de alto rendimiento WSL."
      : "Foil surf lessons in Tamarindo, Costa Rica. No prior experience needed. KT equipment. WSL high-performance surf instructor."
  });

  const galleryImages = [
    { src: "/gallery%201.jpeg", alt: seo.equipment },
    { src: "/gallery%202.jpg", alt: seo.classes },
    { src: "/gallery%203.jpg", alt: seo.facilities },
    { src: "/gallery%204.jpg", alt: seo.heroFoil },
    { src: "/foilhome.jpg", alt: seo.heroFoil },
    { src: "/instructor.jpg", alt: seo.instructor },
    { src: "/surfhome.jpeg", alt: seo.heroSurf },
    { src: "/thomas-surf.jpg", alt: seo.instructor }
  ];

  return (
    <div className="bg-brand-carbon text-brand-sand">
      {/* Hero Section */}
      <section className="relative min-h-[520px] h-[68vh] flex items-center justify-center">
        <img 
          src="/foilhome.jpg" 
          alt={seo.heroFoil} 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-brand-carbon/60"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[clamp(2.35rem,10vw,4.5rem)] text-brand-sand mb-6 font-display font-black tracking-wider sm:tracking-widest uppercase"
          >
            {t.hero.title}
          </motion.h1>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-14 md:py-20 px-4 max-w-6xl mx-auto border-b border-brand-sand/10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[3/4] max-w-md mx-auto w-full overflow-hidden bg-brand-carbon border-4 border-brand-teal relative"
          >
            <img 
              src="/instructor.jpg" 
              alt={seo.instructor} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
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
                  <Trophy className="w-5 h-5 text-brand-teal flex-shrink-0" />
                  <span className="text-sm font-bold tracking-wider uppercase text-brand-sand/90">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
            <h2 className="text-[clamp(1.6rem,7vw,2.25rem)] text-brand-sand mb-5 font-display uppercase tracking-wider sm:tracking-widest font-black">
              {common.meetInstructor}
            </h2>
            <div className="text-lg text-brand-sand/80 leading-relaxed space-y-4">
              {t.instructor.bio.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Foil Lessons Section */}
      <section className="py-14 md:py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.6rem,7vw,2.25rem)] text-brand-sand mb-4 font-display uppercase tracking-wider sm:tracking-widest font-black">{t.packages.title}</h2>
            <p className="text-lg text-brand-sand/70 max-w-3xl mx-auto">{t.packages.subtitle}</p>
          </div>
          <PackageCards items={t.packages.items} labels={t.packages.labels} accent="teal" layout="twoCentered" />
        </div>
      </section>

      {/* Rentals Section */}
      <section className="py-14 md:py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative min-h-[360px] overflow-hidden border border-brand-sand/20"
            >
              <img src="/gallery%202.jpg" alt={seo.equipment} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-carbon/85 via-brand-carbon/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 border border-brand-sand/30 bg-brand-carbon/70 px-5 py-3 backdrop-blur-sm">
                <span className="font-display text-3xl font-black tracking-widest text-brand-sand">{t.rentals.logo}</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl text-brand-sand mb-5 font-display uppercase tracking-widest font-black">{t.rentals.title}</h2>
              <p className="text-brand-sand/75 mb-5 leading-relaxed">{t.rentals.description}</p>
              <p className="text-brand-sand/75 mb-8 leading-relaxed">{t.rentals.note}</p>
              <div className="flex flex-wrap gap-3">
                {t.rentals.items.map((item) => (
                  <span key={item.type} className="border border-brand-sand/20 px-4 py-2 text-sm font-bold uppercase tracking-wider text-brand-sand/85">
                    {item.type}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Extras Section */}
      <ExtrasSection language={language} variant="foil" />

      {/* Forecast Section */}
      <section className="py-14 md:py-20 px-4 border-b border-brand-sand/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[clamp(1.6rem,7vw,2rem)] text-brand-sand mb-4 font-display uppercase tracking-wider sm:tracking-widest font-black">{t.forecast.title}</h2>
          <p className="text-brand-sand/70 mb-12">{t.forecast.description}</p>
          <div className="border border-brand-sand/20 bg-brand-sand/[0.03] p-3 sm:p-5 shadow-2xl">
            <SurfForecastWidget />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-14 md:py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-[clamp(1.6rem,7vw,2rem)] text-brand-sand mb-10 md:mb-12 text-center font-display uppercase tracking-wider sm:tracking-widest font-black">{common.gallery}</h2>
        <GalleryLightbox images={galleryImages} />
      </section>
    </div>
  );
}
