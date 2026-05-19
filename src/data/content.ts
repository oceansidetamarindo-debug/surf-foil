export type Language = 'es' | 'en';
export type Branch = 'surf' | 'foil' | 'about' | 'services' | null;

export const content = {
  en: {
    nav: {
      home: "Home",
      surf: "Surf",
      foil: "Foil",
      about: "About Us",
      services: "Other Services",
      contact: "Contact"
    },
    entry: {
      title: "Choose your experience",
      surf: "Surf",
      foil: "Foil"
    },
    footer: {
      aboutTitle: "Ocean Side",
      aboutText: "We bring high-performance training to a close, personalized, and authentic experience. We help surfers and foil riders of all levels progress faster, enjoy the process more, and connect with the ocean — in a unique environment that combines community, passion, and constant evolution.",
      contactTitle: "Contact",
      whatsappBtn: "Message us on WhatsApp",
      socialTitle: "Follow Us",
      copyright: "© 2026 Ocean Side. All rights reserved.",
      ctaQuestion: "Surf or foil?",
      ctaSurf: "SURF",
      ctaFoil: "FOIL"
    },
    about: {
      title: "About Us",
      text1: "Ocean Side is an academy born from a surf family, with the mission of sharing knowledge from a real, close, and constantly evolving perspective. We combine high-performance training with a personalized experience, always maintaining the essence of community, family, and passion for the ocean.",
      text2: "We aim to accompany surfers and foil riders of all levels in their progress, in a space designed to enjoy, learn, and evolve."
    },
    services: {
      title: "Other Services",
      items: [
        { name: "Massages", desc: "Book your massage before or after class. The best way to end a day in the ocean.", price: "Price to be confirmed" },
        { name: "Nanny", desc: "Professional supervision for kids while adults are in the water. Worry-free.", price: "Price to be confirmed" },
        { name: "Cocktails & Brunch", desc: "Enjoy a drink or brunch at Pangas Restaurant with an ocean view. The perfect complement.", price: "Price to be confirmed" },
        { name: "Showers", desc: "Full facilities to shower after your session.", price: "Included in classes" },
        { name: "Lockers", desc: "Store your belongings safely during the entire class.", price: "Included in classes" },
        { name: "Beach Club Access", desc: "Access to Puerta de Sal facilities and its beachfront beach club.", price: "Price to be confirmed" }
      ]
    },
    extras: {
      title: "Customize your experience",
      button: "Ask us about your custom combo on WhatsApp →"
    },
    surf: {
      hero: {
        title: "Learn from a Champion",
        subtitle: "Thomas Pathenay, Latin American and Costa Rican National Champion, takes you from your first wave to high-performance surfing."
      },
      instructor: {
        name: "Thomas Pathenay Olivari",
        badges: [
          "Costa Rican National Champion Sub-18 · 2024 and reigning champion 2026",
          "Latin American Champion Sub-18 · 2024",
          "Active WSL Competitor (World Surf League) — QS and Pro Junior",
          "Sponsored by: Quiksilver · Fuwax · KT · Future Fins"
        ],
        bio: "Tomás Pathenay is 18 years old and already competing at the highest level of professional surfing. Costa Rican National Champion Sub-18 in 2024 and reigning champion in 2026, Latin American Champion, and active WSL competitor — his surfing is more than technique: it's the result of growing up in the water, a family built around the ocean, and years of real work.\n\nThat's exactly what he brings to every lesson: precision, ocean reading, and the ability to see what each student needs to take the next step."
      },
      classes: {
        title: "Surf Classes",
        description: "From your first wave to competition maneuvers. Every class, one step closer to the surfer you want to be.",
        items: [
          { type: "PRIVATE CLASS", subtitle: "1 on 1 · dedicated instructor", price: "$100 per person", desc: "The fastest way to progress, with a 100% personalized approach based on your level and goals.", features: ["2 hours of class", "Board included", "Lycra included", "Insurance", "Pre-surf theory on land", "100% personalized attention"] },
          { type: "GROUP CLASS", subtitle: "From 3 people", price: "$85 per person", desc: "Learn in a group and share the process with other surfers. An ideal option to progress together, get motivated and enjoy the water as a team, in a dynamic and fun environment.", features: ["2 hours of class", "Board included", "Lycra included", "Insurance", "Pre-surf theory on land", "+4 people: an extra instructor is added"] }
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
      packages: {
        title: "More than a lesson — an experience",
        subtitle: "We design custom packages so your day in the ocean is complete from start to finish.",
        items: [
          { name: "Surf + Puerta de Sal Experience", desc: "Surf class (private or group) + full access to facilities: showers, lockers, bar. Optional massage. Ideal for guests of Puerta de Sal and El Tesoro hotels.", price: "Price to be confirmed" },
          { name: "Surf & Brunch / Cocktail", desc: "Surf class + brunch or cocktail at Pangas included. The best ending after a wave: a good drink with an ocean view.", price: "Price to be confirmed" },
          { name: "Full Family", desc: "Class for adults + nanny included while kids are supervised. A worry-free day in the ocean for the whole family.", price: "Price to be confirmed" }
        ]
      },
      forecast: {
        title: "Surf Forecast",
        description: "How are the waves? Check real-time surf conditions before your session."
      }
    },
    foil: {
      hero: {
        title: "Fly above the water.",
        subtitle: "Glide over the surface with a unique feeling of lightness and flow, rising above the water."
      },
      instructor: {
        name: "Thomas Pathenay Olivari",
        badges: [
          "Costa Rican National Champion Sub-18 · 2024 and reigning champion 2026",
          "Latin American Champion Sub-18 · 2024",
          "Active WSL Competitor (World Surf League) — QS and Pro Junior",
          "Sponsored by: Quiksilver · Fuwax · KT · Future Fins"
        ],
        bio: "Tomás's technical foundation in high-performance surfing is what makes his foil lessons unique. The balance, water reading, and body control he developed competing in the WSL are exactly the skills needed to master foil — and the same ones he teaches from day one.\n\nYou don't need prior experience. You need the right instructor."
      },
      intro: "Foil surf invites you to experience a new way of connecting with the ocean, where every movement becomes smooth and continuous. With a progressive and safe approach, you'll be able to feel that sensation of \"flying\" from your very first sessions — no prior experience needed.",
      classes: {
        title: "Foil Classes",
        items: [
          { type: "FOIL CLASS", subtitle: "E-Foil · Tow-in · Surf Foil", price: "From $250 per class", features: ["2 hours", "Lycra included", "Helmet included", "Insurance", "Personalized instruction", "No prior experience needed"] },
          { type: "PACKAGES", subtitle: "More classes, more discount", price: "Discounts available for more classes", desc: "Ask us on WhatsApp to build your custom package.", features: [] }
        ]
      },
      rentals: {
        title: "Foil Rentals",
        description: "KT equipment rental is available for riders with prior foil experience.",
        note: "Foil rental is available for people with prior foil experience or who have completed at least one introductory class with us.",
        items: [
          { type: "Complete Setup" },
          { type: "Board Only" },
          { type: "Foil Only" }
        ]
      },
      packages: {
        title: "More than a lesson — an experience",
        subtitle: "We design custom packages so your day in the ocean is complete from start to finish.",
        items: [
          { name: "Foil + Puerta de Sal Experience", desc: "Foil class + full access to facilities. Optional massage. The perfect combination of adrenaline and relaxation.", price: "Price to be confirmed" },
          { name: "Foil & Brunch / Cocktail", desc: "Foil class + brunch or cocktail at Pangas included. The best ending after a wave: a good drink with an ocean view.", price: "Price to be confirmed" },
          { name: "Full Family", desc: "Class for adults + nanny included while kids are supervised. A worry-free day in the ocean for the whole family.", price: "Price to be confirmed" }
        ]
      }
    },
    common: {
      gallery: "Gallery",
      bookNow: "Book Now via WhatsApp",
      back: "Back to Home",
      followUs: "Follow Us",
      meetInstructor: "Meet your instructor"
    },
    seo: {
      alt: {
        heroSurf: "Tomás Pathenay surfing in Tamarindo Costa Rica",
        heroFoil: "Foil surf lesson in Tamarindo with professional instructor",
        classes: "Private surf lessons Tamarindo beach Guanacaste",
        instructor: "Tomás Pathenay Costa Rica national surf champion WSL instructor",
        equipment: "KT foil equipment surf foil lessons Tamarindo",
        facilities: "Ocean Side Surf school Pangas Restaurant Tamarindo showers lockers",
        logo: "Ocean Side Tamarindo Costa Rica"
      }
    }
  },
  es: {
    nav: {
      home: "Inicio",
      surf: "Surf",
      foil: "Foil",
      about: "Quiénes somos",
      services: "Otros servicios",
      contact: "Contacto"
    },
    entry: {
      title: "Elige tu experiencia",
      surf: "Surf",
      foil: "Foil"
    },
    footer: {
      aboutTitle: "Ocean Side",
      aboutText: "Llevamos el entrenamiento de alto rendimiento a una experiencia cercana, personalizada y auténtica. Ayudamos a surfistas y riders de foil de todos los niveles a progresar más rápido, disfrutar más el proceso y conectar con el mar, en un entorno único que combina comunidad, pasión y evolución constante.",
      contactTitle: "Contacto",
      whatsappBtn: "Escribinos por WhatsApp",
      socialTitle: "Seguinos",
      copyright: "© 2026 Ocean Side. Todos los derechos reservados.",
      ctaQuestion: "¿Surfeamos o foil?",
      ctaSurf: "SURF",
      ctaFoil: "FOIL"
    },
    about: {
      title: "Quiénes somos",
      text1: "Ocean Side es una academia nacida de una familia surfista, con la misión de compartir el conocimiento desde un enfoque real, cercano y en constante evolución. Combinamos entrenamiento de alto rendimiento con una experiencia personalizada, manteniendo siempre la esencia de comunidad, familia y pasión por el mar.",
      text2: "Buscamos acompañar a surfistas y riders de foil de todos los niveles en su progreso, en un espacio diseñado para disfrutar, aprender y evolucionar."
    },
    services: {
      title: "Otros servicios",
      items: [
        { name: "Masajes", desc: "Reservá tu masaje antes o después de la clase. El mejor cierre para un día en el mar.", price: "Precio a confirmar" },
        { name: "Niñera", desc: "Supervisión profesional para los chicos mientras los adultos están en el agua. Sin preocupaciones.", price: "Precio a confirmar" },
        { name: "Cocktails & Brunch", desc: "Disfrutá un trago o brunch en Pangas Restaurant con vista al mar. El complemento perfecto.", price: "Precio a confirmar" },
        { name: "Duchas", desc: "Instalaciones completas para ducharte al terminar tu sesión.", price: "Incluido en clases" },
        { name: "Lockers", desc: "Guardá tus pertenencias con total seguridad durante toda la clase.", price: "Incluido en clases" },
        { name: "Acceso Beach Club", desc: "Acceso a las instalaciones de Puerta de Sal y su beach club frente al mar.", price: "Precio a confirmar" }
      ]
    },
    extras: {
      title: "Personaliza tu experiencia",
      button: "Consultanos tu combinación por WhatsApp →"
    },
    surf: {
      hero: {
        title: "Aprende de un Campeón",
        subtitle: "Thomas Pathenay, Campeón Latinoamericano y Nacional de Costa Rica, te lleva desde tu primera ola hasta maniobras de alto rendimiento."
      },
      instructor: {
        name: "Tomás Pathenay Olivari",
        badges: [
          "Campeón Nacional de Costa Rica Sub-18 · 2024 y actual campeón 2026",
          "Campeón Latinoamericano Sub-18 · 2024",
          "Competidor activo del WSL (World Surf League) — QS y Pro Junior",
          "Patrocinado por: Quiksilver · Fuwax · KT · Future Fins"
        ],
        bio: "Tomás Pathenay tiene 18 años y ya compite al más alto nivel del surf mundial. Campeón nacional de Costa Rica Sub-18 en 2024 y actual campeón 2026, campeón latinoamericano y competidor activo del WSL — su surf no es solo técnica: es el resultado de crecer en el agua, de una familia que vive el mar y de años de trabajo real.\n\nEso mismo es lo que trae a cada clase: precisión, lectura del océano y la capacidad de ver en cada alumno lo que necesita para dar el siguiente paso."
      },
      classes: {
        title: "Clases de Surf",
        description: "Desde tu primera ola hasta maniobras de competencia. Cada clase, un paso más cerca del surfer que querés ser.",
        items: [
          { type: "CLASE PERSONALIZADA", subtitle: "1 a 1 · instructor dedicado", price: "$100 por persona", desc: "La forma más rápida de progresar, con un enfoque 100% personalizado según tu nivel y tus objetivos.", features: ["2 horas de clase", "Tabla incluida", "Lycra incluida", "Seguro", "Guía teórica previa en tierra", "Atención 100% personalizada"] },
          { type: "CLASE GRUPAL", subtitle: "A partir de 3 personas", price: "$85 por persona", desc: "Aprendé en grupo y compartí el proceso con otros surfers. Una opción ideal para progresar juntos, motivarse y disfrutar el agua en equipo, en un ambiente dinámico y divertido.", features: ["2 horas de clase", "Tabla incluida", "Lycra incluida", "Seguro", "Guía teórica previa en tierra", "+4 personas: se agrega un instructor"] }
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
      packages: {
        title: "Más que una clase — una experiencia",
        subtitle: "Diseñamos paquetes a medida para que tu día en el mar sea completo de principio a fin.",
        items: [
          { name: "Surf + Experiencia Puerta de Sal", desc: "Clase de surf (personalizada o grupal) + acceso completo a las instalaciones: duchas, lockers, bar. Masaje opcional. Ideal para huéspedes de los hoteles Puerta de Sal y El Tesoro.", price: "Precio a confirmar con el cliente" },
          { name: "Surf & Brunch / Cóctel", desc: "Clase de surf o foil + brunch o cóctel en Pangas incluido. El mejor cierre después de una ola: un buen trago con vista al mar.", price: "Precio a confirmar con el cliente" },
          { name: "Familia Completa", desc: "Clase para adultos + niñera incluida mientras los chicos están supervisados. Un día en el mar sin preocupaciones para toda la familia.", price: "Precio a confirmar con el cliente" }
        ]
      },
      forecast: {
        title: "Pronóstico de Surf",
        description: "¿Cómo están las olas? Revisá las condiciones en tiempo real antes de tu clase."
      }
    },
    foil: {
      hero: {
        title: "Vuela sobre el agua.",
        subtitle: "Deslizate sobre el agua con una sensación de ligereza y fluidez única, elevándote por encima de la superficie."
      },
      instructor: {
        name: "Tomás Pathenay Olivari",
        badges: [
          "Campeón Nacional de Costa Rica Sub-18 · 2024 y actual campeón 2026",
          "Campeón Latinoamericano Sub-18 · 2024",
          "Competidor activo del WSL (World Surf League) — QS y Pro Junior",
          "Patrocinado por: Quiksilver · Fuwax · KT · Future Fins"
        ],
        bio: "La base técnica de Tomás en surf de alto rendimiento es lo que hace únicas sus clases de foil. El equilibrio, la lectura del agua y el control corporal que desarrolló compitiendo en el WSL son exactamente las habilidades que se necesitan para dominar el foil — y las mismas que enseña desde el primer día.\n\nNo necesitás experiencia previa. Necesitás el instructor correcto."
      },
      intro: "El foil surf te invita a experimentar una nueva forma de conexión con el mar, donde cada movimiento se vuelve suave y continuo. Con un enfoque progresivo y seguro, vas a poder sentir esa sensación de \"volar\" desde tus primeras sesiones, sin necesidad de experiencia previa.",
      classes: {
        title: "Tarjetas de foil — precio y qué incluye",
        items: [
          { type: "CLASE DE FOIL", subtitle: "E-Foil · Tow-in · Surf Foil", price: "Desde $250 por clase", features: ["2 horas", "Lycra incluida", "Casco incluido", "Seguro", "Instrucción personalizada", "Sin experiencia previa necesaria"] },
          { type: "PAQUETES", subtitle: "Más clases, más descuento", price: "Descuentos disponibles por más clases", desc: "Consultanos por WhatsApp para armar tu paquete a medida.", features: [] }
        ]
      },
      rentals: {
        title: "Alquiler de equipo KT",
        description: "El alquiler de equipo KT está disponible para riders con experiencia previa en foil.",
        note: "El alquiler de foil está disponible para personas con experiencia previa en foil o que hayan completado al menos una clase introductoria con nosotros.",
        items: [
          { type: "Equipo Completo" },
          { type: "Solo Tabla" },
          { type: "Solo Foil" }
        ]
      },
      packages: {
        title: "Más que una clase — una experiencia",
        subtitle: "Diseñamos paquetes a medida para que tu día en el mar sea completo de principio a fin.",
        items: [
          { name: "Foil + Experiencia Puerta de Sal", desc: "Clase de foil + acceso completo a las instalaciones. Masaje opcional. La combinación perfecta de adrenalina y relax.", price: "Precio a confirmar con el cliente" },
          { name: "Foil & Brunch / Cóctel", desc: "Clase de foil + brunch o cóctel en Pangas incluido. El mejor cierre después de una ola: un buen trago con vista al mar.", price: "Precio a confirmar con el cliente" },
          { name: "Familia Completa", desc: "Clase para adultos + niñera incluida mientras los chicos están supervisados. Un día en el mar sin preocupaciones para toda la familia.", price: "Precio a confirmar con el cliente" }
        ]
      }
    },
    common: {
      gallery: "Galería",
      bookNow: "Reserva por WhatsApp",
      back: "Volver al Inicio",
      followUs: "Síguenos",
      meetInstructor: "Conoce a tu instructor"
    },
    seo: {
      alt: {
        heroSurf: "Tomás Pathenay surfeando en Tamarindo Costa Rica",
        heroFoil: "Clase de foil surf en Tamarindo instructor profesional",
        classes: "Clases de surf privadas en playa Tamarindo Guanacaste",
        instructor: "Tomás Pathenay campeón nacional surf Costa Rica instructor WSL",
        equipment: "Equipos foil KT clases Tamarindo Costa Rica",
        facilities: "Ocean Side Escuela surf Pangas Restaurant Tamarindo duchas lockers",
        logo: "Ocean Side Tamarindo Costa Rica"
      }
    }
  }
};
