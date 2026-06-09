import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

interface PackageItem {
  name: string;
  subtitle?: string;
  teaser: string;
  details: string;
  included: string;
  whatsappMessage: string;
}

interface Props {
  items: PackageItem[];
  accent?: 'wood' | 'teal';
  layout?: 'four' | 'threeCentered' | 'twoCentered';
  labels: {
    seeMore: string;
    seeLess: string;
    book: string;
    customize: string;
  };
}

const whatsappNumber = '50671961637';

const accentClasses = {
  wood: {
    hoverBorder: 'hover:border-brand-wood',
    text: 'text-brand-wood',
    button: 'bg-brand-wood hover:bg-brand-wood/80',
    outlineHover: 'hover:border-brand-wood hover:text-brand-wood'
  },
  teal: {
    hoverBorder: 'hover:border-brand-teal',
    text: 'text-brand-teal',
    button: 'bg-brand-teal hover:bg-brand-teal/80',
    outlineHover: 'hover:border-brand-teal hover:text-brand-teal'
  }
};

export function PackageCards({ items, labels, accent = 'wood', layout = 'four' }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const colors = accentClasses[accent];
  const gridClass = {
    four: 'grid md:grid-cols-2 xl:grid-cols-4 gap-5',
    threeCentered: 'grid md:grid-cols-2 xl:grid-cols-3 gap-5 max-w-5xl mx-auto',
    twoCentered: 'grid md:grid-cols-2 gap-5 max-w-4xl mx-auto'
  }[layout];

  const scrollToExtras = () => {
    document.getElementById('personaliza-experiencia')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className={gridClass}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(item.whatsappMessage)}`;

        return (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className={`bg-brand-carbon border border-brand-sand/20 ${colors.hoverBorder} transition-colors p-6 flex flex-col min-h-[360px]`}
          >
            <h3 className="text-xl font-bold tracking-wider uppercase text-brand-sand mb-2">
              {item.name}
            </h3>
            {item.subtitle && (
              <p className={`${colors.text} text-sm font-bold uppercase tracking-wider mb-4`}>
                {item.subtitle}
              </p>
            )}
            <p className="text-brand-sand/75 leading-relaxed mb-5">
              {item.teaser}
            </p>

            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className={`inline-flex items-center gap-2 ${colors.text} text-sm font-bold uppercase tracking-wider mb-5 self-start`}
              aria-expanded={isOpen}
            >
              {isOpen ? labels.seeLess : labels.seeMore}
              <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-brand-sand/80 text-sm leading-relaxed mb-4">
                    {item.details}
                  </p>
                  <p className={`${colors.text} text-xs font-bold uppercase tracking-wider mb-5`}>
                    {item.included}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-auto pt-5 border-t border-brand-sand/10 grid gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center ${colors.button} text-brand-carbon font-bold uppercase tracking-wider px-4 py-3 transition-colors text-sm`}
              >
                {labels.book}
              </a>
              <button
                type="button"
                onClick={scrollToExtras}
                className={`inline-flex items-center justify-center border border-brand-sand/25 ${colors.outlineHover} text-brand-sand font-bold uppercase tracking-wider px-4 py-3 transition-colors text-sm`}
              >
                {labels.customize}
              </button>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
