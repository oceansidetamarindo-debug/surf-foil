import { ArrowLeft, Instagram, Facebook } from 'lucide-react';
import { Branch, content, Language } from '../data/content';
import { motion } from 'motion/react';
import { SurfForecastWidget } from './SurfForecastWidget';

interface Props {
  language: Language;
  setBranch: (branch: Branch) => void;
}

export function SurfPage({ language, setBranch }: Props) {
  const t = content[language].surf;
  const common = content[language].common;

  const galleryImages = [
    "https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526342122811-2a9c8512023d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1414490929659-9a12b7e31907?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <button 
          onClick={() => setBranch(null)}
          className="flex items-center gap-2 text-white hover:text-blue-200 transition-colors bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">{common.back}</span>
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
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
            className="text-xl md:text-2xl text-gray-200 mb-8 font-light"
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg"
          >
            {t.hero.cta}
          </motion.a>
        </div>
      </section>

      {/* Classes Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.classes.title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.classes.description}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {t.classes.items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.level}</h3>
              <p className="text-gray-600 mb-6 min-h-[3rem]">{item.desc}</p>
              <div className="text-2xl font-bold text-blue-600">{item.price}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Rentals & Trips Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Rentals */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.rentals.title}</h2>
            <p className="text-gray-600 mb-8">{t.rentals.description}</p>
            <div className="space-y-4">
              {t.rentals.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                  <span className="font-medium text-gray-900">{item.type}</span>
                  <span className="text-blue-600 font-semibold">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Trips */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.trips.title}</h2>
            <p className="text-gray-600 mb-8">{t.trips.description}</p>
            <div className="space-y-4">
              {t.trips.items.map((item, index) => (
                <div key={index} className="bg-white p-5 rounded-xl shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-gray-900">{item.destination}</span>
                    <span className="text-blue-600 font-semibold">{item.price}</span>
                  </div>
                  <span className="text-sm text-gray-500">{item.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Forecast Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.forecast.title}</h2>
          <p className="text-gray-600 mb-12">{t.forecast.description}</p>
          <SurfForecastWidget />
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 max-w-6xl mx-auto bg-gray-50 rounded-3xl mb-20">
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

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-400 text-sm">
            {common.footer}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">{common.followUs}</span>
            <a href="#" className="text-white hover:text-blue-400 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-white hover:text-blue-400 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
