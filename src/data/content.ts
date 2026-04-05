export type Language = 'es' | 'en';
export type Branch = 'surf' | 'foil' | null;

export const content = {
  en: {
    nav: {
      home: "Home",
      surf: "Surf",
      foil: "Foil"
    },
    entry: {
      title: "Choose your experience",
      surf: "Surf",
      foil: "Foil"
    },
    footer: {
      aboutTitle: "Surf & Foil Academy",
      aboutText: "[Short description of the academy. Mission and vision pending client confirmation.]",
      contactTitle: "Contact",
      whatsappBtn: "Message us on WhatsApp",
      socialTitle: "Social Media",
      copyright: "© 2026 Surf & Foil Academy. All rights reserved."
    },
    surf: {
      hero: {
        title: "Learn from a Champion",
        subtitle: "Thomas Pathenay, Latin American and Costa Rican National Champion, takes you from your first wave to high-performance surfing."
      },
      instructor: {
        name: "Thomas Pathenay Olivari",
        badges: [
          "U18 CR National Champion",
          "U18 Latin American Champion",
          "World Top 13 • 4th South American 2024"
        ],
        bio: "With over [X] years surfing the Costa Rican Pacific waves, Thomas brings his competitive experience to every class. His method combines elite technique with the passion of someone who grew up in the ocean."
      },
      classes: {
        title: "Surf Classes",
        description: "From your first wave to competition maneuvers. Every class, one step closer to the surfer you want to be.",
        items: [
          { type: "Private Class", desc: "One class, one instructor, all the attention on you. The fastest way to progress, 100% tailored to your level and goals." },
          { type: "Semi-Private Class", desc: "Ideal for two people who want to learn together. Same personalized attention, shared between two." },
          { type: "Group Class", desc: "Learn in a group with other surfers. A great option to meet people and enjoy the water as a team." }
        ]
      },
      rentals: {
        title: "Board Rentals",
        description: "Board rentals — ask us about sizes and availability.",
        items: [
          { type: "Shortboards" },
          { type: "Softboards" },
          { type: "Longboards" }
        ]
      },
      trips: {
        title: "Surf Trips",
        items: [
          { name: "[Spot 1 Name]", desc: "[Spot 1 description pending from client. 2-3 lines.]", image: "https://images.unsplash.com/photo-1414490929659-9a12b7e31907?auto=format&fit=crop&w=800&q=80" },
          { name: "[Spot 2 Name]", desc: "[Spot 2 description pending from client. 2-3 lines.]", image: "https://images.unsplash.com/photo-1526342122811-2a9c8512023d?auto=format&fit=crop&w=800&q=80" }
        ]
      },
      forecast: {
        title: "Surf Forecast",
        description: "How are the waves? Check real-time surf conditions before your session."
      }
    },
    foil: {
      hero: {
        title: "Fly Over the Water",
        subtitle: "Foil surf lifts you above the water. Literally. By your first lesson, you'll already know what it feels like to fly. No prior experience needed."
      },
      instructor: {
        name: "Thomas Pathenay Olivari",
        badges: [
          "U18 CR National Champion",
          "U18 Latin American Champion",
          "World Top 13 • 4th South American 2024"
        ],
        bio: "Thomas doesn't just teach foil: he's with you from the first second you leave the water until you achieve your first flight. A personalized, safe process designed for fast progress."
      },
      intro: "Foil surfing is the evolution of traditional surfing. A hydrofoil under the board lifts you above the water and lets you fly over the waves with unmatched smoothness and speed. You don't need prior experience to start: in your first class you'll already feel what it's like to take off.",
      classes: {
        title: "Foil Classes",
        items: [
          { type: "Private Class", desc: "An instructor dedicated exclusively to you. Ideal if it's your first time on a foil or if you want to work on a specific technique.", badges: ["E-Foil", "Tow-in", "Surf Foil"] },
          { type: "Semi-Private Class", desc: "For two people. Same quality of instruction, shared between two.", badges: ["E-Foil", "Tow-in", "Surf Foil"] },
          { type: "Group Class", desc: "Learn foil in a group. A different experience to share with friends or meet people with the same passion.", badges: ["E-Foil", "Tow-in"] }
        ]
      },
      rentals: {
        title: "Foil Rentals",
        description: "KS and top-tier equipment for experienced riders. Ask us about availability and requirements.",
        note: "Foil rental is available for people with prior foil experience or who have completed at least one introductory class with us.",
        items: [
          { type: "Complete Setup" },
          { type: "Board Only" },
          { type: "Foil Only" }
        ]
      }
    },
    common: {
      gallery: "Gallery",
      bookNow: "Book Now via WhatsApp",
      back: "Back to Home",
      followUs: "Follow Us",
      meetInstructor: "Meet your instructor"
    }
  },
  es: {
    nav: {
      home: "Inicio",
      surf: "Surf",
      foil: "Foil"
    },
    entry: {
      title: "Elige tu experiencia",
      surf: "Surf",
      foil: "Foil"
    },
    footer: {
      aboutTitle: "Surf & Foil Academy",
      aboutText: "[Descripción corta de la escuela. Misión y visión pendientes de confirmación por el cliente.]",
      contactTitle: "Contacto",
      whatsappBtn: "Escribinos por WhatsApp",
      socialTitle: "Redes sociales",
      copyright: "© 2026 Surf & Foil Academy. Todos los derechos reservados."
    },
    surf: {
      hero: {
        title: "Aprende de un Campeón",
        subtitle: "Thomas Pathenay, Campeón Latinoamericano y Nacional de Costa Rica, te lleva desde tu primera ola hasta maniobras de alto rendimiento."
      },
      instructor: {
        name: "Thomas Pathenay Olivari",
        badges: [
          "Campeón Nacional CR Sub-18",
          "Campeón Latinoamericano Sub-18",
          "Top 13 del Mundo • 4° Sudamericano 2024"
        ],
        bio: "Con más de [X] años surfeando en las olas del Pacífico costarricense, Thomas lleva su experiencia competitiva a cada clase. Su método combina la técnica de élite con la pasión de quien creció en el mar."
      },
      classes: {
        title: "Clases de Surf",
        description: "Desde tu primera ola hasta maniobras de competencia. Cada clase, un paso más cerca del surfer que querés ser.",
        items: [
          { type: "Clase Privada", desc: "Una clase, un instructor, toda la atención para vos. El formato más rápido para progresar, adaptado 100% a tu nivel y objetivos." },
          { type: "Clase Semi-Privada", desc: "Ideal para dos personas que quieren aprender juntas. Misma atención personalizada, compartida entre dos." },
          { type: "Clase Compartida", desc: "Aprendé en grupo con otros surfers. Una buena opción para conocer gente y disfrutar el agua en equipo." }
        ]
      },
      rentals: {
        title: "Alquiler de Tablas",
        description: "Alquiler de tablas — consultanos medidas y disponibilidad.",
        items: [
          { type: "Shortboards" },
          { type: "Softboards" },
          { type: "Longboards" }
        ]
      },
      trips: {
        title: "Surf Trips",
        items: [
          { name: "[Nombre del Spot 1]", desc: "[Descripción del spot 1 pendiente del cliente. 2-3 líneas.]", image: "https://images.unsplash.com/photo-1414490929659-9a12b7e31907?auto=format&fit=crop&w=800&q=80" },
          { name: "[Nombre del Spot 2]", desc: "[Descripción del spot 2 pendiente del cliente. 2-3 líneas.]", image: "https://images.unsplash.com/photo-1526342122811-2a9c8512023d?auto=format&fit=crop&w=800&q=80" }
        ]
      },
      forecast: {
        title: "Pronóstico de Surf",
        description: "¿Cómo están las olas? Revisá las condiciones en tiempo real antes de tu clase."
      }
    },
    foil: {
      hero: {
        title: "Vuela Sobre el Agua",
        subtitle: "El foil surf te eleva sobre el agua. Literalmente. En tu primera clase ya vas a sentir lo que es despegar. Sin experiencia previa necesaria."
      },
      instructor: {
        name: "Thomas Pathenay Olivari",
        badges: [
          "Campeón Nacional CR Sub-18",
          "Campeón Latinoamericano Sub-18",
          "Top 13 del Mundo • 4° Sudamericano 2024"
        ],
        bio: "Thomas no solo enseña foil: te acompaña desde el primer segundo que salís del agua hasta que lográs tu primer vuelo. Un proceso personalizado, seguro y diseñado para que avances rápido."
      },
      intro: "El foil surf es la evolución del surf tradicional. Una hidrofóil debajo de la tabla te eleva sobre el agua y te permite volar sobre las olas con una suavidad y velocidad que no se parece a nada. No necesitás experiencia previa para empezar: en tu primera clase ya vas a sentir lo que es despegar.",
      classes: {
        title: "Clases de Foil",
        items: [
          { type: "Clase Privada", desc: "Un instructor dedicado exclusivamente a vos. Ideal si es tu primera vez en foil o si querés trabajar una técnica específica.", badges: ["E-Foil", "Tow-in", "Surf Foil"] },
          { type: "Clase Semi-Privada", desc: "Para dos personas. Misma calidad de instrucción, compartida entre dos.", badges: ["E-Foil", "Tow-in", "Surf Foil"] },
          { type: "Clase Compartida", desc: "Aprendé foil en grupo. Una experiencia distinta para vivir con amigos o conocer gente con la misma pasión.", badges: ["E-Foil", "Tow-in"] }
        ]
      },
      rentals: {
        title: "Alquiler de Foil",
        description: "Equipos KS y de primera línea para riders con experiencia. Consultanos disponibilidad y requisitos.",
        note: "El alquiler de foil está disponible para personas con experiencia previa en foil o que hayan completado al menos una clase introductoria con nosotros.",
        items: [
          { type: "Equipo Completo" },
          { type: "Solo Tabla" },
          { type: "Solo Foil" }
        ]
      }
    },
    common: {
      gallery: "Galería",
      bookNow: "Reserva por WhatsApp",
      back: "Volver al Inicio",
      followUs: "Síguenos",
      meetInstructor: "Conoce a tu instructor"
    }
  }
};
