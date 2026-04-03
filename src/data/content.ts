export type Language = 'es' | 'en';
export type Branch = 'surf' | 'foil' | null;

export const content = {
  en: {
    entry: {
      title: "Choose your experience",
      surf: "Surf",
      foil: "Foil",
      footer: {
        about: "About Us",
        contact: "Contact",
        social: "Social Media"
      }
    },
    surf: {
      hero: {
        title: "Learn from a Champion",
        subtitle: "Join the Latin American and Costa Rica Surf Champion for an unforgettable experience in the waves.",
        cta: "Book Your Class"
      },
      classes: {
        title: "Surf Classes",
        description: "Tailored classes for all levels, from your first wave to advanced maneuvers.",
        items: [
          { level: "Beginner", desc: "Learn the basics, safety, and catch your first waves.", price: "From $50" },
          { level: "Intermediate", desc: "Improve your technique, paddling, and turns.", price: "From $60" },
          { level: "Advanced", desc: "Advanced maneuvers, wave reading, and competition prep.", price: "From $80" }
        ]
      },
      rentals: {
        title: "Board Rentals",
        description: "High-quality boards for every condition and skill level.",
        items: [
          { type: "Shortboards", price: "$20/day" },
          { type: "Funboards", price: "$25/day" },
          { type: "Longboards", price: "$30/day" }
        ]
      },
      trips: {
        title: "Surf Trips",
        description: "Explore the best secret spots and world-class waves.",
        items: [
          { destination: "Local Spots", duration: "Half Day", price: "$100" },
          { destination: "Coastal Expedition", duration: "Full Day", price: "$200" }
        ]
      },
      forecast: {
        title: "Surf Forecast",
        description: "Current conditions and forecast for Tamarindo."
      }
    },
    foil: {
      hero: {
        title: "Fly Over the Water",
        subtitle: "Experience the ultimate thrill of foil surfing with expert guidance.",
        cta: "Start Flying"
      },
      classes: {
        title: "Foil Classes",
        description: "Master the foil with safe, step-by-step personalized instruction.",
        items: [
          { level: "Beginner (E-Foil / Tow-in)", desc: "Learn to balance and lift off safely.", price: "From $100" },
          { level: "Advanced (Surf Foil)", desc: "Catch waves and pump to connect them.", price: "From $120" }
        ]
      },
      rentals: {
        title: "Foil Rentals",
        description: "Top-tier foil gear for experienced riders.",
        items: [
          { type: "Complete Setup", price: "$80/day" },
          { type: "Board Only", price: "$40/day" },
          { type: "Foil Only", price: "$50/day" }
        ]
      }
    },
    common: {
      gallery: "Gallery",
      bookNow: "Book Now via WhatsApp",
      back: "Back to Home",
      footer: "© 2026 Surf & Foil Academy. All rights reserved.",
      followUs: "Follow Us"
    }
  },
  es: {
    entry: {
      title: "Elige tu experiencia",
      surf: "Surf",
      foil: "Foil",
      footer: {
        about: "Quiénes somos",
        contact: "Contacto",
        social: "Redes sociales"
      }
    },
    surf: {
      hero: {
        title: "Aprende de un Campeón",
        subtitle: "Únete al Campeón Latinoamericano y de Costa Rica para una experiencia inolvidable en las olas.",
        cta: "Reserva tu Clase"
      },
      classes: {
        title: "Clases de Surf",
        description: "Clases adaptadas para todos los niveles, desde tu primera ola hasta maniobras avanzadas.",
        items: [
          { level: "Principiante", desc: "Aprende lo básico, seguridad y toma tus primeras olas.", price: "Desde $50" },
          { level: "Intermedio", desc: "Mejora tu técnica, remada y giros.", price: "Desde $60" },
          { level: "Avanzado", desc: "Maniobras avanzadas, lectura de olas y prep. para competencia.", price: "Desde $80" }
        ]
      },
      rentals: {
        title: "Alquiler de Tablas",
        description: "Tablas de alta calidad para cada condición y nivel de habilidad.",
        items: [
          { type: "Shortboards", price: "$20/día" },
          { type: "Funboards", price: "$25/día" },
          { type: "Longboards", price: "$30/día" }
        ]
      },
      trips: {
        title: "Surf Trips",
        description: "Explora los mejores spots secretos y olas de clase mundial.",
        items: [
          { destination: "Spots Locales", duration: "Medio Día", price: "$100" },
          { destination: "Expedición Costera", duration: "Día Completo", price: "$200" }
        ]
      },
      forecast: {
        title: "Pronóstico de Surf",
        description: "Condiciones actuales y pronóstico para Tamarindo."
      }
    },
    foil: {
      hero: {
        title: "Vuela Sobre el Agua",
        subtitle: "Experimenta la máxima emoción del foil surf con guía experta.",
        cta: "Comienza a Volar"
      },
      classes: {
        title: "Clases de Foil",
        description: "Domina el foil con instrucción personalizada, segura y paso a paso.",
        items: [
          { level: "Principiante (E-Foil / Tow-in)", desc: "Aprende a equilibrarte y despegar con seguridad.", price: "Desde $100" },
          { level: "Avanzado (Surf Foil)", desc: "Toma olas y bombea para conectarlas.", price: "Desde $120" }
        ]
      },
      rentals: {
        title: "Alquiler de Foil",
        description: "Equipos de foil de primer nivel para riders experimentados.",
        items: [
          { type: "Equipo Completo", price: "$80/día" },
          { type: "Solo Tabla", price: "$40/día" },
          { type: "Solo Foil", price: "$50/día" }
        ]
      }
    },
    common: {
      gallery: "Galería",
      bookNow: "Reserva por WhatsApp",
      back: "Volver al Inicio",
      footer: "© 2026 Surf & Foil Academy. Todos los derechos reservados.",
      followUs: "Síguenos"
    }
  }
};
