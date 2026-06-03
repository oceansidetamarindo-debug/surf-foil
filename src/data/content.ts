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
        { name: "Massages", desc: "Book your massage before or after your lesson. The best way to end a day in the ocean.", price: "Price to be confirmed" },
        { name: "Nanny", desc: "Professional supervision for kids while adults are in the water. Worry-free.", price: "Price to be confirmed" },
        { name: "Cocktails & Brunch", desc: "Enjoy a drink or brunch at Pangas Restaurant with an ocean view. The perfect complement.", price: "Price to be confirmed" },
        { name: "Lockers", desc: "Store your belongings safely during the entire lesson.", price: "Included in lessons" },
        { name: "Beach Club Access", desc: "Access to Puerta de Sal facilities and its beachfront beach club.", price: "Price to be confirmed" },
        { name: "Photo/Video", desc: "Add photo and video coverage to take your ocean session home.", price: "Price to be confirmed" },
        { name: "Yoga", desc: "A calm land session to stretch, breathe and reset by the ocean.", price: "Price to be confirmed" }
      ]
    },
    extras: {
      title: "Customize your experience",
      button: "Ask us about your custom combo on WhatsApp →",
      items: [
        { name: "Nanny", desc: "Professional supervision for kids while adults are in the water. Worry-free.", price: "Price to be confirmed" },
        { name: "Beach Club Access", desc: "Access to Puerta de Sal facilities and its beachfront beach club.", price: "Price to be confirmed" },
        { name: "Photo/Video", desc: "Add photo and video coverage to take your ocean session home.", price: "Price to be confirmed" }
      ],
      foilItems: [
        { name: "Nanny", desc: "Professional supervision for kids while adults are in the water. Worry-free.", price: "Price to be confirmed" },
        { name: "Beach Club Access", desc: "Access to Puerta de Sal facilities and its beachfront beach club.", price: "Price to be confirmed" },
        { name: "Photo/Video", desc: "Add photo and video coverage to take your ocean session home.", price: "Price to be confirmed" },
        { name: "Tow-in", desc: "Fly above the water with the help of a jet ski and discover one of the most exciting ways to practice foil.", price: "Price to be confirmed" }
      ]
    },
    surf: {
      hero: {
        title: "Learn from a Champion",
        subtitle: "Tomás Pathenay, Latin American and Costa Rican National Champion, takes you from your first wave to high-performance surfing."
      },
      instructor: {
        name: "Tomás Pathenay Olivari",
        badges: [
          "Costa Rican National Champion Sub-18 · 2024 and reigning champion 2026",
          "Latin American Champion Sub-18 · 2024",
          "Active WSL Competitor (World Surf League) — QS and Pro Junior",
          "Sponsored by: Quiksilver · Fuwax · KT · Future Fins"
        ],
        bio: "Tomás Pathenay takes you from your first wave to high-performance surfing.\n\nHe developed a strong passion for surfing from a young age and today represents the new generation of Costa Rica.\n\nHis surfing is more than technique. It’s the result of growing up in Playa Tamarindo, a family built around the ocean and years of real work.\n\nThat’s exactly what he brings to every lesson: precision, ocean reading and the ability to see what each person needs to take the next step."
      },
      classes: {
        title: "Surf Lessons",
        description: "From your first wave to competition maneuvers. Every lesson, one step closer to the surfer you want to be.",
        items: [
          { type: "PRIVATE LESSON", subtitle: "1 on 1 · dedicated instructor", price: "Check availability", desc: "From your first wave to competition maneuvers. Every class, one step closer to the surfer you want to be. You can have your own private lesson with a 100% personalized approach - 1 on 1. The fastest way to progress based on your level and goals.", features: ["2-hour lesson", "Board included", "Lycra included", "Insurance", "Pre-surf theory on land", "100% personalized attention"] },
          { type: "GROUP LESSON", subtitle: "From 3 people", price: "Check availability", desc: "Learn in a group and share the process with other surfers. An ideal option to progress together, get motivated and enjoy the water as a team, in a dynamic and fun environment.", features: ["2-hour lesson", "Board included", "Lycra included", "Insurance", "Pre-surf theory on land", "+4 people: an extra instructor is added"] }
        ]
      },
      rentals: {
        title: "Board Rentals",
        description: "Board rentals — ask us about sizes and availability. Shortboards, funboards, longboards and boogie boards.",
        items: [
          { type: "Shortboards" },
          { type: "Funboards" },
          { type: "Longboards" },
          { type: "Boogie Boards" }
        ]
      },
      packages: {
        title: "Surf Lessons",
        subtitle: "Pick the format that fits your goals and customize the rest of the experience.",
        labels: {
          seeMore: "See more",
          seeLess: "See less",
          book: "Book",
          customize: "Customize"
        },
        items: [
          { name: "Private Lessons", subtitle: "1 to 3 people", teaser: "From your first wave to competition maneuvers. Every class, one step closer to the surfer you want to be.", details: "You can have your own private lesson with a 100% personalized approach - 1 on 1. The fastest way to progress based on your level and goals. Or learn in your own group (up to 3 per instructor). An ideal option to progress together, get motivated and enjoy the water as a team, in a dynamic and fun environment.", included: "2 hours of duration · board and lycra included", whatsappMessage: "Hi! I want to book Private Lessons at Ocean Side." },
          { name: "Ocean Side Progress Pack", teaser: "2 days of lessons + video analysis to fast-track your progress.", details: "We film your surfing, analyze it together and work on the key points so every session counts twice as much. Ideal if you want real results in a short time.", included: "5 hours · board, lycra and videos included", whatsappMessage: "Hi! I want to book the Ocean Side Progress Pack." },
          { name: "Mini Grom Lesson", teaser: "For kids under 13. Safety, confidence and fun in the ocean.", details: "A program designed so kids can experience the ocean from an early age. The instructor adapts every lesson to the child's age and level, always prioritizing safety and the desire to come back.", included: "2 hours · board and lycra included", whatsappMessage: "Hi! I want to book the Mini Grom Lesson package at Ocean Side." },
          { name: "Ocean Side Surf Trips", teaser: "Explore the best nearby spots based on the day's conditions. Guided and tailored to your level.", details: "We head out in search of the best waves based on conditions. Advanced in-water coaching and real-time feedback.", included: "4/6 hours · snack and a refreshing drink included", whatsappMessage: "Hi! I want to book Ocean Side Surf Trips." }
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
        name: "Tomás Pathenay Olivari",
        badges: [
          "Costa Rican National Champion Sub-18 · 2024 and reigning champion 2026",
          "Latin American Champion Sub-18 · 2024",
          "Active WSL Competitor (World Surf League) — QS and Pro Junior",
          "Sponsored by: Quiksilver · Fuwax · KT · Future Fins"
        ],
        bio: "Driven by a lifelong passion for the ocean, Tomás Pathenay is expanding his experience into the world of foil. Motivated by constant learning, adventure and time in the water, he brings his enthusiasm and commitment to every session, helping others discover this discipline in a safe and fun way."
      },
      intro: "Foil surf invites you to experience a new way of connecting with the ocean, where every movement becomes smooth and continuous. With a progressive and safe approach, you'll be able to feel that sensation of \"flying\" from your very first sessions — no prior experience needed.",
      classes: {
        title: "Foil Lessons"
      },
      packages: {
        title: "Foil Lessons",
        subtitle: "Foil surf invites you to experience a new way of connecting with the ocean, where every movement becomes smooth and continuous. With a progressive and safe approach, you can feel that sensation of flying from your very first sessions, no prior experience needed.",
        labels: {
          seeMore: "See more",
          seeLess: "See less",
          book: "Book",
          customize: "Customize"
        },
        items: [
          { name: "Private Lesson", teaser: "Your first step into foil with a safe, progressive and personalized approach.", details: "Foil surf invites you to experience a new way of connecting with the ocean, where every movement becomes smooth and continuous. With a progressive and safe approach, you can feel that sensation of flying from your very first sessions, no prior experience needed.", included: "2 hours · lycra, helmet, insurance and personalized instruction included", whatsappMessage: "Hi! I want to book a Private Foil Lesson at Ocean Side." },
          { name: "Primer Vuelo", teaser: "A focused introductory foil session to understand the basics and start flying safely.", details: "We work step by step on balance, body position, water reading and confidence so your first foil experience feels clear, safe and exciting.", included: "2 hours · lycra, helmet, insurance and personalized instruction included", whatsappMessage: "Hi! I want to book Primer Vuelo at Ocean Side." },
          { name: "Ocean Side Take Off", teaser: "3 days of lessons + video analysis to fast-track your progress.", details: "A progression pack for riders who want to build consistency. We combine time in the water, video analysis and focused feedback so each session builds on the previous one.", included: "6 hours · lycra, helmet, insurance and videos included", whatsappMessage: "Hi! I want to book Ocean Side Take Off at Ocean Side." }
        ]
      },
      rentals: {
        title: "Foil Rentals",
        description: "KT equipment rental is available for riders with prior foil experience.",
        note: "KT Foiling is a premium brand recognized for its innovation, quality and performance in the foil world.",
        logo: "KT CR",
        items: [
          { type: "Complete Setup" },
          { type: "Board Only" },
          { type: "Foil Only" }
        ]
      },
      forecast: {
        title: "Surf Forecast",
        description: "How are the waves? Check real-time conditions before your session."
      }
    },
    common: {
      gallery: "Gallery",
      bookNow: "Book Now via WhatsApp",
      back: "Back to Home",
      followUs: "Follow Us",
      meetInstructor: "Meet your instructor",
      availability: "Check availability"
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
        { name: "Lockers", desc: "Guardá tus pertenencias con total seguridad durante toda la clase.", price: "Incluido en clases" },
        { name: "Acceso Beach Club", desc: "Acceso a las instalaciones de Puerta de Sal y su beach club frente al mar.", price: "Precio a confirmar" },
        { name: "Foto/Video", desc: "Sumá cobertura de fotos y video para llevarte el recuerdo de tu sesión en el mar.", price: "Precio a confirmar" },
        { name: "Yoga", desc: "Una sesión en tierra para estirar, respirar y resetear frente al mar.", price: "Precio a confirmar" }
      ]
    },
    extras: {
      title: "Personaliza tu experiencia",
      button: "Consultanos tu combinación por WhatsApp →",
      items: [
        { name: "Niñera", desc: "Supervisión profesional para los chicos mientras los adultos están en el agua. Sin preocupaciones.", price: "Precio a confirmar" },
        { name: "Acceso Beach Club", desc: "Acceso a las instalaciones de Puerta de Sal y su beach club frente al mar.", price: "Precio a confirmar" },
        { name: "Foto/Video", desc: "Sumá cobertura de fotos y video para llevarte el recuerdo de tu sesión en el mar.", price: "Precio a confirmar" }
      ],
      foilItems: [
        { name: "Niñera", desc: "Supervisión profesional para los chicos mientras los adultos están en el agua. Sin preocupaciones.", price: "Precio a confirmar" },
        { name: "Acceso Beach Club", desc: "Acceso a las instalaciones de Puerta de Sal y su beach club frente al mar.", price: "Precio a confirmar" },
        { name: "Foto/Video", desc: "Sumá cobertura de fotos y video para llevarte el recuerdo de tu sesión en el mar.", price: "Precio a confirmar" },
        { name: "Tow-in", desc: "Vuela sobre el agua con la ayuda de una moto acuática y descubre una de las formas más emocionantes de practicar foil.", price: "Precio a confirmar" }
      ]
    },
    surf: {
      hero: {
        title: "Aprende de un Campeón",
        subtitle: "Tomás Pathenay, Campeón Latinoamericano y Nacional de Costa Rica, te lleva desde tu primera ola hasta maniobras de alto rendimiento."
      },
      instructor: {
        name: "Tomás Pathenay Olivari",
        badges: [
          "Campeón Nacional de Costa Rica Sub-18 · 2024 y actual campeón 2026",
          "Campeón Latinoamericano Sub-18 · 2024",
          "Competidor activo del WSL (World Surf League) — QS y Pro Junior",
          "Patrocinado por: Quiksilver · Fuwax · KT · Future Fins"
        ],
        bio: "Tomás Pathenay te acompaña desde tu primera ola hasta el surf de alto rendimiento.\n\nDesarrolló una fuerte pasión por el surf desde muy chico y hoy representa a la nueva generación de Costa Rica.\n\nSu surf es más que técnica. Es el resultado de crecer en Playa Tamarindo, en una familia construida alrededor del océano y de años de trabajo real.\n\nEso es exactamente lo que trae a cada clase: precisión, lectura del océano y la capacidad de ver qué necesita cada persona para dar el siguiente paso."
      },
      classes: {
        title: "Clases de Surf",
        description: "Desde tu primera ola hasta maniobras de competencia. Cada clase, un paso más cerca del surfer que querés ser.",
        items: [
          { type: "CLASE PERSONALIZADA", subtitle: "1 a 1 · instructor dedicado", price: "Consultar disponibilidad", desc: "Desde tu primera ola hasta maniobras de competencia. Cada clase, un paso más cerca del surfer que querés ser. Podés tener tu clase privada con un enfoque 100% personalizado, 1 a 1. La forma más rápida de progresar según tu nivel y objetivos.", features: ["2 horas de clase", "Tabla incluida", "Lycra incluida", "Seguro", "Guía teórica previa en tierra", "Atención 100% personalizada"] },
          { type: "CLASE GRUPAL", subtitle: "A partir de 3 personas", price: "Consultar disponibilidad", desc: "Aprendé en grupo y compartí el proceso con otros surfers. Una opción ideal para progresar juntos, motivarse y disfrutar el agua en equipo, en un ambiente dinámico y divertido.", features: ["2 horas de clase", "Tabla incluida", "Lycra incluida", "Seguro", "Guía teórica previa en tierra", "+4 personas: se agrega un instructor"] }
        ]
      },
      rentals: {
        title: "Alquiler de Tablas",
        description: "Alquiler de tablas: consultanos medidas y disponibilidad. Shortboards, funboards, longboards y boogie boards.",
        items: [
          { type: "Shortboards" },
          { type: "Funboards" },
          { type: "Longboards" },
          { type: "Boogie Boards" }
        ]
      },
      packages: {
        title: "Clases de Surf",
        subtitle: "Elegí el formato que mejor acompaña tus objetivos y personalizá el resto de la experiencia.",
        labels: {
          seeMore: "Ver más",
          seeLess: "Ver menos",
          book: "Reservar",
          customize: "Mejorá tu experiencia"
        },
        items: [
          { name: "Clases Privadas", subtitle: "1 a 3 personas", teaser: "Desde tu primera ola hasta maniobras de competencia. Cada clase, un paso más cerca del surfer que querés ser.", details: "Podés tener tu clase privada con un enfoque 100% personalizado, 1 a 1. La forma más rápida de progresar según tu nivel y objetivos. O aprender con tu propio grupo (hasta 3 personas por instructor). Una opción ideal para progresar juntos, motivarse y disfrutar el agua en equipo, en un ambiente dinámico y divertido.", included: "2 horas de duración · tabla y lycra incluidas", whatsappMessage: "Hola! Quiero reservar Clases Privadas en Ocean Side." },
          { name: "Ocean Side Progress Pack", teaser: "2 días de clases + análisis de video para acelerar tu progreso.", details: "Grabamos tu surf, lo analizamos juntos y trabajamos los puntos clave para que cada sesión cuente el doble. Ideal si querés resultados reales en poco tiempo.", included: "5 horas · tabla, lycra y videos incluidos", whatsappMessage: "Hola! Quiero reservar el Ocean Side Progress Pack." },
          { name: "Mini Grom Lesson", teaser: "Clases para menores de 13 años. Seguridad, confianza y diversión en el océano.", details: "Un programa pensado para que los chicos vivan el mar desde chicos. El instructor adapta cada clase a la edad y nivel del niño, priorizando siempre la seguridad y las ganas de volver.", included: "2 horas · tabla y lycra incluidas", whatsappMessage: "Hola! Quiero reservar el paquete Mini Grom Lesson en Ocean Side." },
          { name: "Ocean Side Surf Trips", teaser: "Explorá los mejores spots del día con un guía experto. Personalizado para tu nivel.", details: "Salimos en busca de las mejores olas según las condiciones. Coaching avanzado en el agua y feedback en tiempo real.", included: "4 a 6 horas · snack y bebida incluidos", whatsappMessage: "Hola! Quiero reservar Ocean Side Surf Trips." }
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
        bio: "Impulsado por una pasión de toda la vida por el mar, Tomás Pathenay está expandiendo su experiencia al mundo del foil. Motivado por el aprendizaje constante, la aventura y el tiempo en el agua, transmite su entusiasmo y compromiso en cada sesión, acompañando a otros a descubrir esta disciplina de forma segura y divertida."
      },
      intro: "El foil surf te invita a experimentar una nueva forma de conexión con el mar, donde cada movimiento se vuelve suave y continuo. Con un enfoque progresivo y seguro, vas a poder sentir esa sensación de \"volar\" desde tus primeras sesiones, sin necesidad de experiencia previa.",
      classes: {
        title: "Clases de Foil"
      },
      packages: {
        title: "Clases de Foil",
        subtitle: "El foil surf te invita a experimentar una nueva forma de conexión con el mar, donde cada movimiento se vuelve suave y continuo. Con un enfoque progresivo y seguro, vas a poder sentir esa sensación de \"volar\" desde tus primeras sesiones, sin necesidad de experiencia previa.",
        labels: {
          seeMore: "Ver más",
          seeLess: "Ver menos",
          book: "Reservar",
          customize: "Mejorá tu experiencia"
        },
        items: [
          { name: "Clase Privada", teaser: "Tu primer paso en foil con un enfoque seguro, progresivo y personalizado.", details: "El foil surf te invita a experimentar una nueva forma de conexión con el mar, donde cada movimiento se vuelve suave y continuo. Con un enfoque progresivo y seguro, vas a poder sentir esa sensación de \"volar\" desde tus primeras sesiones, sin necesidad de experiencia previa.", included: "2 horas · lycra, casco, seguro e instrucción personalizada incluidos", whatsappMessage: "Hola! Quiero reservar una Clase Privada de Foil en Ocean Side." },
          { name: "Primer Vuelo", teaser: "Una clase introductoria de foil para entender las bases y empezar a volar con seguridad.", details: "Trabajamos paso a paso el equilibrio, la postura, la lectura del agua y la confianza para que tu primera experiencia en foil sea clara, segura y emocionante.", included: "2 horas · lycra, casco, seguro e instrucción personalizada incluidos", whatsappMessage: "Hola! Quiero reservar Primer Vuelo en Ocean Side." },
          { name: "Ocean Side Take Off", teaser: "3 días de clases + video análisis para acelerar tu progreso.", details: "Un paquete de progresión para riders que quieren construir consistencia. Combinamos tiempo en el agua, video análisis y feedback enfocado para que cada sesión se apoye en la anterior.", included: "6 horas · lycra, casco, seguro y videos incluidos", whatsappMessage: "Hola! Quiero reservar Ocean Side Take Off en Ocean Side." }
        ]
      },
      rentals: {
        title: "Alquiler de equipo KT",
        description: "El alquiler de equipo KT está disponible para riders con experiencia previa en foil.",
        note: "KT Foiling es una marca premium reconocida por su innovación, calidad y rendimiento en el mundo del foil.",
        logo: "KT CR",
        items: [
          { type: "Equipo Completo" },
          { type: "Solo Tabla" },
          { type: "Solo Foil" }
        ]
      },
      forecast: {
        title: "Pronóstico de Surf",
        description: "¿Cómo están las olas? Revisá las condiciones en tiempo real antes de tu clase."
      }
    },
    common: {
      gallery: "Galería",
      bookNow: "Reserva por WhatsApp",
      back: "Volver al Inicio",
      followUs: "Síguenos",
      meetInstructor: "Conoce a tu instructor",
      availability: "Consultar disponibilidad"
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
