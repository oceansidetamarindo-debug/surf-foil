import { content, Language } from '../data/content';
import { motion } from 'motion/react';

interface Props {
  language: Language;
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
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1537519646099-335112f03225?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-gray-200 font-light"
          >
            {t.hero.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 relative"
          >
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-center px-4">
              [Foto de Thomas en foil - Pendiente]
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{t.instructor.name}</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {t.instructor.badges.map((badge, i) => (
                <span key={i} className="bg-teal-100 text-teal-800 text-xs font-semibold px-3 py-1 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-teal-500 pl-4">
              "{t.instructor.bio}"
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-12 px-4 bg-teal-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl text-gray-800 leading-relaxed font-medium">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Classes Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.classes.title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {t.classes.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-shadow flex flex-col"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.type}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{item.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {item.badges.map((badge, i) => (
                    <span key={i} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.rentals.title}</h2>
            <p className="text-gray-600 mb-4">{t.rentals.description}</p>
            <div className="bg-blue-50 text-blue-800 p-4 rounded-lg text-sm inline-block">
              {t.rentals.note}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {t.rentals.items.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 text-center font-medium text-gray-900 shadow-sm">
                {item.type}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{common.gallery}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-square rounded-xl overflow-hidden"
            >
              <img src={src} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
