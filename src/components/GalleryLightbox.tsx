import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

interface GalleryImage {
  src: string;
  alt: string;
}

interface Props {
  images: GalleryImage[];
  initialVisibleCount?: number;
  showMoreLabel?: string;
  showLessLabel?: string;
}

export function GalleryLightbox({
  images,
  initialVisibleCount = 4,
  showMoreLabel = "See more",
  showLessLabel = "See less"
}: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const displayedImages = isExpanded ? images : images.slice(0, initialVisibleCount);
  const activeImage = activeIndex === null ? null : displayedImages[activeIndex];
  const hasMoreImages = images.length > initialVisibleCount;

  const showPrevious = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + displayedImages.length) % displayedImages.length);
  };

  const showNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % displayedImages.length);
  };

  const toggleExpanded = () => {
    setIsExpanded((current) => !current);
    setActiveIndex(null);
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {displayedImages.map((img, index) => (
          <motion.button
            type="button"
            key={img.src}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onClick={() => setActiveIndex(index)}
            className="group aspect-square overflow-hidden border border-brand-sand/20 bg-brand-carbon focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-wood"
            aria-label={img.alt}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-all duration-500 md:grayscale md:group-hover:grayscale-0 md:group-hover:scale-110"
            />
          </motion.button>
        ))}
      </div>

      {hasMoreImages && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={toggleExpanded}
            className="inline-flex items-center justify-center border border-brand-sand/25 px-8 py-3 text-sm font-bold uppercase tracking-wider text-brand-sand hover:border-brand-wood hover:text-brand-wood transition-colors"
          >
            {isExpanded ? showLessLabel : showMoreLabel}
          </button>
        </div>
      )}

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 z-[80] bg-brand-carbon/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-4 right-4 w-11 h-11 border border-brand-sand/25 bg-brand-carbon/80 flex items-center justify-center text-brand-sand hover:border-brand-wood transition-colors"
              aria-label="Close gallery"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={showPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 border border-brand-sand/25 bg-brand-carbon/80 hidden sm:flex items-center justify-center text-brand-sand hover:border-brand-wood transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[82vh] max-w-full object-contain border border-brand-sand/15"
            />
            <button
              type="button"
              onClick={showNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 border border-brand-sand/25 bg-brand-carbon/80 hidden sm:flex items-center justify-center text-brand-sand hover:border-brand-wood transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
