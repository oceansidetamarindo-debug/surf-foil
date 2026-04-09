import { useState } from 'react';
import { Branch, Language } from './data/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EntryScreen } from './components/EntryScreen';
import { SurfPage } from './components/SurfPage';
import { FoilPage } from './components/FoilPage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [language, setLanguage] = useState<Language>('es');
  const [branch, setBranch] = useState<Branch>(null);

  return (
    <div className="font-sans text-brand-sand bg-brand-carbon selection:bg-brand-blue selection:text-white min-h-screen flex flex-col">
      <Navbar language={language} setLanguage={setLanguage} branch={branch} setBranch={setBranch} />
      
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          {branch === null && (
            <motion.div
              key="entry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="h-[calc(100vh-5rem)]" // Fill remaining height minus navbar
            >
              <EntryScreen language={language} setBranch={setBranch} />
            </motion.div>
          )}
          
          {branch === 'surf' && (
            <motion.div
              key="surf"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <SurfPage language={language} />
            </motion.div>
          )}

          {branch === 'foil' && (
            <motion.div
              key="foil"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <FoilPage language={language} />
            </motion.div>
          )}

          {branch === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <AboutPage language={language} />
            </motion.div>
          )}

          {branch === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <ServicesPage language={language} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer language={language} />

      <WhatsAppButton />
    </div>
  );
}
