import { content, Language } from '../data/content';
import { motion } from 'motion/react';
import { useSEO } from '../hooks/useSEO';

interface Props {
  language: Language;
}

export function AboutPage({ language }: Props) {
  const t = content[language].about;

  useSEO({
    title: "Quiénes Somos | Surf & Foil Academy Tamarindo",
    description: language === 'es'
      ? "Conoce a Surf & Foil Academy, una academia nacida de una familia surfista en Tamarindo, Costa Rica."
      : "Meet Surf & Foil Academy, an academy born from a surf family in Tamarindo, Costa Rica."
  });

  return (
    <div className="bg-brand-carbon text-brand-sand min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-black tracking-widest uppercase mb-12 text-center"
        >
          {t.title}
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-8 text-lg md:text-xl leading-relaxed text-brand-sand/80"
        >
          <p className="border-l-4 border-brand-wood pl-6 py-2">
            {t.text1}
          </p>
          <p className="pl-6">
            {t.text2}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
