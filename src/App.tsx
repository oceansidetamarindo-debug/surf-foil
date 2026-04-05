import { useState, useEffect } from 'react';
import { Branch, Language } from './data/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EntryScreen } from './components/EntryScreen';
import { SurfPage } from './components/SurfPage';
import { FoilPage } from './components/FoilPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [language, setLanguage] = useState<Language>('es');
  const [branch, setBranch] = useState<Branch>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [branch]);

  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-blue-200 min-h-screen flex flex-col">
      <Navbar language={language} setLanguage={setLanguage} branch={branch} setBranch={setBranch} />
      
      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          {branch === null && (
            <motion.div
              key="entry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="h-[calc(100vh-4rem)]" // Fill remaining height minus navbar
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
        </AnimatePresence>
      </main>

      <Footer language={language} />

      <WhatsAppButton />
    </div>
  );
}
