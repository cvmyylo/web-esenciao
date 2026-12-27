import type { Locale } from "@/lib/i18n";

export interface CourseItem {
  number: string;
  region: string;
  coordinates: string;
  title: string;
  description: string;
  originNote: string;
}

export interface PairingOption {
  title: string;
  description: string;
  price: string;
}

export interface ExperienceItem {
  number: string;
  title: string;
  summary: string;
  href: string;
}

export interface TerritoryStop {
  number: string;
  region: string;
  element: string;
  note: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DinnerEdition {
  id: string;
  dateLabel: string;
  season: string;
  seatsLeft: number;
}

export const SITE_CONTENT: Record<
  Locale,
  {
    nav: {
      history: string;
      menu: string;
      reservations: string;
      contact: string;
      route: string;
    };
    hero: {
      location: string;
      handle: string;
      scrollHint: string;
    };
    home: {
      verticalLines: string[];
      manifestoQuote: string;
      manifestoLeft: string;
      manifestoRight: string;
      esenciaHeading: string;
      esenciaP1: string;
      esenciaP2: string;
      experiencesCta: string;
      reservationsCta: string;
      routeHeading: string;
      routeP1: string;
      routeP2: string;
      routeCta: string;
      instagramCta: string;
    };
    reservations: {
      heading: string;
      experiences: ExperienceItem[];
      bookNow: string;
      policyHeading: string;
      policyP1: string;
      policyP2: string;
      policyP3: string;
      formHeading: string;
      formIntro: string;
      editions: DinnerEdition[];
      fields: {
        edition: string;
        experience: string;
        guests: string;
        pairing: string;
        name: string;
        email: string;
        phone: string;
        notes: string;
        notesPlaceholder: string;
        submit: string;
      };
      seatsAvailable: string;
      confirmedTitle: string;
      confirmedBody: string;
      confirmedCodeLabel: string;
      confirmedReset: string;
    };
    menu: {
      heading: string;
      subtitle: string;
      price: string;
      coursesLabel: string;
      courses: CourseItem[];
      pairingHeading: string;
      pairings: PairingOption[];
      bookButton: string;
    };
    route: {
      heading: string;
      kicker: string;
      summary: string;
      inclusionsTitle: string;
      inclusions: string[];
      price: string;
      bookButton: string;
      territoriesHeading: string;
      territoriesIntro: string;
      territories: TerritoryStop[];
      faqHeading: string;
      faqs: FaqItem[];
    };
    contact: {
      heading: string;
      blocks: {
        label: string;
        lines: { text: string; href?: string }[];
      }[];
      clandestineNote: string;
    };
    footer: {
      col1Links: { label: string; href: string }[];
      address: string;
      contactLine: string;
      scheduleTitle: string;
      scheduleLines: string[];
      credit: string;
    };
  }
> = {
  es: {
    nav: {
      history: "HISTORIA",
      menu: "12 TIEMPOS",
      reservations: "RESERVAS",
      contact: "CONTACTO",
      route: "LA RUTA",
    },
    hero: {
      location: "MESA CLANDESTINA · SANTIAGO, CHILE",
      handle: "@VITINO_EO",
      scrollHint: "DESLIZAR",
    },
    home: {
      verticalLines: [
        "UN RECORRIDO",
        "LONGITUDINAL",
        "POR EL ORIGEN",
        "ORGÁNICO DE CHILE",
      ],
      manifestoQuote:
        "La alimentación es la base para cuidar la naturaleza; en nuestra mesa secreta converge Chile desde su origen",
      manifestoLeft:
        "Guiados por la diversidad longitudinal del territorio y sus materias primas sin artificios, trazamos una cena clandestina de 12 tiempos que une la costa del Pacífico, los valles centrales, la cordillera y los bosques australes.",
      manifestoRight:
        "Contamos historias que nacen del diálogo directo con campesinos orgánicos, pescadores artesanales, recolectores y guardianes de semillas. Cada plato es un mapa vivo de estación, suelo y oficio.",
      esenciaHeading: "ESENCIA O",
      esenciaP1:
        "Interpretamos la riqueza orgánica de Chile a través de cenas clandestinas a puerta cerrada para solo catorce comensales por encuentro. La dirección exacta se revela veinticuatro horas antes, abriendo paso a una mesa silenciosa, íntima y sin intermediarios.",
      esenciaP2:
        "Liderado por Vitiño, el proyecto nace de la convicción de cocinar exclusivamente con ingredientes agroecológicos, de recolección silvestre respetuosa y trazabilidad directa con quienes cuidan la tierra.",
      experiencesCta: "EXPERIENCIAS",
      reservationsCta: "RESERVAR MESA",
      routeHeading: "LA RUTA",
      routeP1:
        "La Ruta de Vitiño es nuestro archivo vivo de investigación en terreno. Recorremos Chile desde Valparaíso hasta Magallanes retratando materias primas en su origen: tomate limachino, camarones de barro, avellana silvestre, carne orgánica de libre pastoreo, motemei y madera de picoyo.",
      routeP2:
        "En colaboración con agricultores, comunidades locales, artesanos y cocineros de todo el país, cada viaje nutre la memoria de los doce tiempos y devuelve visibilidad a las personas que sostienen nuestra biodiversidad.",
      routeCta: "EXPLORAR LA RUTA",
      instagramCta: "@LA_RUTA_DE_VITINO",
    },
    reservations: {
      heading: "EXPERIENCIAS",
      experiences: [
        {
          number: "01",
          title: "CENA CLANDESTINA · 12 TIEMPOS",
          summary:
            "3.5 horas aprox. Un recorrido orgánico por 12 territorios de Chile en mesa secreta de 14 cupos.",
          href: "/menu",
        },
        {
          number: "02",
          title: "INMERSIÓN DE ORIGEN + 12 TIEMPOS",
          summary:
            "5.5 horas aprox. Acceso previo a la cocina, mesa de semillas, fermentos del bosque y cena completa.",
          href: "/la-ruta",
        },
        {
          number: "03",
          title: "MESA PRIVADA CLANDESTINA",
          summary:
            "Encuentro a puerta cerrada para grupos de 8 a 14 comensales, diseñado junto a Vitiño según la estación.",
          href: "#solicitud",
        },
      ],
      bookNow: "SOLICITAR CUPO",
      policyHeading: "RESERVAS",
      policyP1:
        "Nuestras cenas clandestinas se realizan en ediciones limitadas de jueves a sábado, con un único turno a las 20:30 horas y capacidad máxima de 14 personas por noche.",
      policyP2:
        "La ubicación secreta en Santiago y las indicaciones de ingreso se envían por mensaje directo y correo electrónico 24 horas antes de la cena.",
      policyP3:
        "Toda la propuesta es 100% orgánica y de estación. Para grupos privados o restricciones alimentarias, avísanos con al menos 72 horas de anticipación a reservas@esenciao.cl.",
      formHeading: "SOLICITUD DE CUPO",
      formIntro:
        "Selecciona una edición disponible para reservar tu lugar en la mesa secreta. Confirmaremos tu cupo y coordenadas por correo.",
      editions: [
        {
          id: "ed-01",
          dateLabel: "Jueves 07 Ene · 20:30",
          season: "Edición Verano Austral",
          seatsLeft: 4,
        },
        {
          id: "ed-02",
          dateLabel: "Viernes 08 Ene · 20:30",
          season: "Edición Verano Austral",
          seatsLeft: 2,
        },
        {
          id: "ed-03",
          dateLabel: "Sábado 09 Ene · 20:30",
          season: "Edición Bosque & Costa",
          seatsLeft: 6,
        },
        {
          id: "ed-04",
          dateLabel: "Viernes 15 Ene · 20:30",
          season: "Edición Bosque & Costa",
          seatsLeft: 8,
        },
      ],
      fields: {
        edition: "EDICIÓN DISPONIBLE",
        experience: "EXPERIENCIA",
        guests: "COMENSALES",
        pairing: "MARIDAJE",
        name: "NOMBRE COMPLETO",
        email: "CORREO ELECTRÓNICO",
        phone: "WHATSAPP / TELÉFONO",
        notes: "RESTRICCIONES ALIMENTARIAS O NOTAS",
        notesPlaceholder: "Alergias, alimentación basada en plantas o celebraciones...",
        submit: "SOLICITAR RESERVA",
      },
      seatsAvailable: "cupos disponibles",
      confirmedTitle: "SOLICITUD REGISTRADA",
      confirmedBody:
        "Hemos recibido tu solicitud para la mesa clandestina. Nuestro equipo verificará disponibilidad y te enviará la confirmación junto a las instrucciones previas. Las coordenadas secretas llegan 24 horas antes del encuentro.",
      confirmedCodeLabel: "CÓDIGO DE REFERENCIA",
      confirmedReset: "REALIZAR OTRA SOLICITUD",
    },
    menu: {
      heading: "TERRITORIO EN ORIGEN",
      subtitle:
        "Un menú degustación clandestino de 12 tiempos y materias primas 100% orgánicas que recorre Chile de mar a cordillera y de norte a sur. Cada momento honra un territorio, su estación y al productor que lo resguarda.",
      price: "$115.000 CLP por persona",
      coursesLabel: "LOS DOCE TIEMPOS",
      courses: [
        {
          number: "01",
          region: "VALPARAÍSO · COSTA",
          coordinates: "33°02'S · 71°37'O",
          title: "Bonito de pesca artesanal",
          description:
            "Cura ligera en sal de costa, emulsión fría de cochayuyo, aceite verde de hinojo silvestre y brotes salinos.",
          originNote: "Pesca artesanal de caleta y recolección costera responsable.",
        },
        {
          number: "02",
          region: "LIMACHE · VALLE",
          coordinates: "32°59'S · 71°15'O",
          title: "Tomate limachino ancestral",
          description:
            "Consomé clarificado al sol, piel macerada en vinagre de uva patrimonial, albahaca orgánica y flor de ajo.",
          originNote: "Semilla libre de químicos rescatada por agricultores del valle.",
        },
        {
          number: "03",
          region: "METROPOLITANA · HUERTA",
          coordinates: "33°26'S · 70°34'O",
          title: "Raíces de estación & semilla",
          description:
            "Zanahorias nativas y nabos asados lentamente bajo ceniza, crema de semillas activadas y hojas amargas.",
          originNote: "Cosecha directa de huertas agroecológicas y ferias orgánicas locales.",
        },
        {
          number: "04",
          region: "MAULE · VILCHES",
          coordinates: "35°36'S · 71°04'O",
          title: "Camarón de barro & estero",
          description:
            "Caldo profundo de caparazones tostados, cola apenas templada, hierbas de ribera y nota mineral cordillerana.",
          originNote: "Tradición campesina del Maule en homenaje a los oficios de campo.",
        },
        {
          number: "05",
          region: "ÑUBLE · COIHUECO",
          coordinates: "36°37'S · 71°49'O",
          title: "Oficio lento & monte",
          description:
            "Lámina de charcutería artesanal de mínima intervención, pera silvestre lactofermentada y aceite de boldo.",
          originNote: "Elaboración lenta y respeto integral por el producto rural.",
        },
        {
          number: "06",
          region: "ARAUCANÍA · SOTOBOSQUE",
          coordinates: "38°44'S · 72°35'O",
          title: "Avellana silvestre · Üñey Ka Füdkü",
          description:
            "Mantequilla tibia de avellana nativa tostada, láminas de piñón tierno, hongos del bosque y caldo de cortezas.",
          originNote: "Del bosque al plato junto a recolectoras y guardianas mapuche.",
        },
        {
          number: "07",
          region: "ARAUCANÍA · PICOYO",
          coordinates: "38°55'S · 71°43'O",
          title: "Humo de resina & flores",
          description:
            "Vegetales de invierno ahumados sutilmente con madera fosilizada de picoyo, miel cruda de ulmo y flores comestibles.",
          originNote: "Resina milenaria de Araucaria araucana y floricultura orgánica del sur.",
        },
        {
          number: "08",
          region: "LOS RÍOS · SELVA VALDIVIANA",
          coordinates: "39°48'S · 73°14'O",
          title: "Hongos húmedos & fermento",
          description:
            "Setas nativas lacadas en miso artesanal de legumbres chilenas, yema curada de gallina libre y hojas del bosque.",
          originNote: "Fermentaciones vivas y recolección estacional de selva fría.",
        },
        {
          number: "09",
          region: "LOS LAGOS · PRADERA",
          coordinates: "41°28'S · 72°56'O",
          title: "Pradera orgánica de libre pastoreo",
          description:
            "Corte madurado a la brasa limpia, jugo reducido de huesos por 24 horas, puré de ajo chilote negro y hierbas.",
          originNote: "Ganadería orgánica certificada de libre pastoreo en el sur de Chile.",
        },
        {
          number: "10",
          region: "CHILOÉ · ARCHIPIÉLAGO",
          coordinates: "42°28'S · 73°46'O",
          title: "Papa patrimonial, luche & murta",
          description:
            "Tres texturas de papas nativas de secano, crujiente de alga luche y acidez fresca de bayas silvestres.",
          originNote: "Biodiversidad insular y saberes agrícolas del archipiélago.",
        },
        {
          number: "11",
          region: "AYSÉN & MAGALLANES · CONFÍN",
          coordinates: "51°43'S · 72°30'O",
          title: "Nieve austral & calafate",
          description:
            "Granizado cristalino de nieve cordillerana, extracción en frío de calafate silvestre y menta de agua.",
          originNote: "Inspirado en el helado de nieve artesanal y la flora subantártica.",
        },
        {
          number: "12",
          region: "ÑUKE MAPU · CIERRE",
          coordinates: "ORIGEN · SEMILLA",
          title: "Motemei, leche de avellana & bosque",
          description:
            "Maíz motemei cocido lentamente en ceniza, emulsión tibia de avellana tostada e infusión viva de hierbas nativas.",
          originNote: "Memoria colonial, soberanía alimentaria y gratitud a la tierra.",
        },
      ],
      pairingHeading: "MARIDAJE",
      pairings: [
        {
          title: "RAÍZ & FERMENTOS · SIN ALCOHOL",
          description:
            "Elixires botánicos de elaboración propia: infusiones en frío, kombuchas de bosque, hidrolatos de flores nativas y extractos de cortezas y raíces.",
          price: "$42.000 CLP por persona",
        },
        {
          title: "VINOS ORGÁNICOS DE TERRITORIO",
          description:
            "Selección de pequeños viñateros chilenos de agricultura orgánica, biodinámica y cepas patrimoniales de secano, sidras naturales y fermentaciones espontáneas.",
          price: "$58.000 CLP por persona",
        },
        {
          title: "EQUILIBRIO ESENCIA O",
          description:
            "Diálogo libre entre vinos de mínima intervención y preparaciones botánicas sin alcohol diseñadas en nuestra cocina para cada tiempo.",
          price: "$52.000 CLP por persona",
        },
      ],
      bookButton: "SOLICITAR RESERVA",
    },
    route: {
      heading: "INMERSIÓN DE ORIGEN",
      kicker: "5.5 HORAS APROX. · DEL BOSQUE AL PLATO",
      summary:
        "Acceso directo al universo creativo y territorial de Vitiño antes de abrir la mesa clandestina. Un recorrido íntimo por nuestra despensa de semillas, archivo de fermentos, maderas nativas y cocina en preparación, culminando con el menú completo de 12 tiempos y maridaje.",
      inclusionsTitle: "LA EXPERIENCIA INCLUYE",
      inclusions: [
        "Recepción privada en el espacio secreto con infusión silvestre de estación",
        "Mesa de materias primas en origen: semillas ancestrales, maderas de picoyo y recolecta del mes",
        "Recorrido por la cava de fermentos, vinagres nativos y extractos botánicos",
        "Degustación directa en cocina junto a Vitiño antes del servicio",
        "Cena clandestina completa: Territorio en Origen (12 tiempos orgánicos)",
        "Maridaje a elección (Vinos Orgánicos, Equilibrio o Raíz & Fermentos sin alcohol)",
      ],
      price: "$185.000 CLP por persona",
      bookButton: "RESERVAR INMERSIÓN",
      territoriesHeading: "BITÁCORA DE TERRITORIOS",
      territoriesIntro:
        "Inspirada en @la_ruta_de_vitino, nuestra investigación documenta diez regiones de Chile para llevar a la mesa productos vivos y honestos.",
      territories: [
        {
          number: "01",
          region: "Valparaíso",
          element: "Pesca artesanal de bonito & huerta costera",
          note: "Oficio de mar y agricultura orgánica en laderas cercanas al Pacífico.",
        },
        {
          number: "02",
          region: "Metropolitana",
          element: "Ecoferias orgánicas & cocina colaborativa",
          note: "Alianzas con productores agroecológicos, artesanos en madera y cocineros.",
        },
        {
          number: "03",
          region: "Maule",
          element: "Camarones de barro & helado de nieve",
          note: "Tradiciones rurales vivas entre los esteros de Talca y la cordillera de Vilches.",
        },
        {
          number: "04",
          region: "Ñuble",
          element: "Saberes de campo & curados lentos",
          note: "Rescate de técnicas campesinas de conservación en Coihueco y sus valles.",
        },
        {
          number: "05",
          region: "Araucanía",
          element: "Avellana silvestre, picoyo & flores nativas",
          note: "Cuidado de la Ñuke Mapu, recolección del bosque de araucarias y flora comestible.",
        },
        {
          number: "06",
          region: "Los Ríos",
          element: "Hongos de selva húmeda & fermentos",
          note: "Biodiversidad fúngica y cortezas aromáticas del bosque templado lluvioso.",
        },
        {
          number: "07",
          region: "Los Lagos",
          element: "Carne orgánica de libre pastoreo",
          note: "Praderas regenerativas sin químicos y ganadería respetuosa del ciclo natural.",
        },
        {
          number: "08",
          region: "Chiloé",
          element: "Papas nativas, algas & bayas del sur",
          note: "Patrimonio agrícola insular, recolección de murtas y costas de mareas vivas.",
        },
        {
          number: "09",
          region: "Aysén",
          element: "Aguas glaciares & brotes australes",
          note: "Pureza hídrica, flora patagónica y cosechas breves de verano frío.",
        },
        {
          number: "10",
          region: "Magallanes",
          element: "Calafate silvestre & confín austral",
          note: "Frutos resistentes al viento subantártico que cierran el viaje longitudinal.",
        },
      ],
      faqHeading: "PREGUNTAS FRECUENTES.",
      faqs: [
        {
          question: "¿Cómo funciona una cena clandestina en Esencia O?",
          answer:
            "Abrimos una mesa única e íntima para un máximo de 14 personas en un espacio privado de Santiago. Todos los comensales comienzan juntos a las 20:30 horas para recorrer los 12 tiempos al ritmo de la cocina y el relato de cada origen.",
        },
        {
          question: "¿Cuándo y cómo recibo la dirección secreta?",
          answer:
            "Una vez confirmada tu reserva, te enviamos la dirección exacta, referencias de acceso y recomendaciones por correo electrónico y WhatsApp exactamente 24 horas antes de la cena.",
        },
        {
          question: "¿Toda la propuesta es 100% orgánica?",
          answer:
            "Sí. Trabajamos exclusivamente con ingredientes agroecológicos, productores orgánicos certificados, pesca artesanal responsable y recolección silvestre de bajo impacto trazada directamente a través de La Ruta de Vitiño.",
        },
        {
          question: "¿Se adaptan a alergias o alimentación basada en plantas?",
          answer:
            "Podemos adaptar el recorrido completo a alimentación vegetariana, basada en plantas o libre de alérgenos específicos si nos avisas con al menos 72 horas de anticipación al momento de solicitar tu cupo.",
        },
        {
          question: "¿Puedo reservar la mesa clandestina de forma privada?",
          answer:
            "Sí. Ofrecemos cenas privadas a puerta cerrada para grupos de 8 a 14 personas, con fechas personalizadas y diálogo directo con Vitiño sobre el enfoque estacional del menú.",
        },
      ],
    },
    contact: {
      heading: "CONTACTO",
      blocks: [
        {
          label: "UBICACIÓN",
          lines: [
            { text: "Mesa Clandestina · Coordenadas secretas" },
            { text: "Santiago, Región Metropolitana (Chile)" },
            { text: "Dirección revelada 24 h antes de cada cena." },
          ],
        },
        {
          label: "RESERVAS Y CUPOS",
          lines: [
            { text: "reservas@esenciao.cl", href: "mailto:reservas@esenciao.cl" },
          ],
        },
        {
          label: "REDES SOCIALES",
          lines: [
            { text: "@vitino_eo", href: "https://www.instagram.com/vitino_eo/" },
            {
              text: "@la_ruta_de_vitino",
              href: "https://www.instagram.com/la_ruta_de_vitino/",
            },
          ],
        },
        {
          label: "PRODUCTORES Y ALIANZAS",
          lines: [
            { text: "origen@esenciao.cl", href: "mailto:origen@esenciao.cl" },
          ],
        },
      ],
      clandestineNote:
        "Si eres productor orgánico, recolector, artesano o guardián de semillas en cualquier región de Chile, escríbenos. La mesa comienza en tu territorio.",
    },
    footer: {
      col1Links: [
        { label: "Historia y Origen", href: "/#historia" },
        { label: "Menú 12 Tiempos", href: "/menu" },
        { label: "La Ruta de Vitiño", href: "/la-ruta" },
        { label: "Política de Reservas", href: "/reservas" },
      ],
      address: "Mesa Clandestina · Santiago, Chile.",
      contactLine: "reservas@esenciao.cl",
      scheduleTitle: "Cenas Clandestinas",
      scheduleLines: [
        "Jueves a Sábado",
        "Apertura 20:00 · Único turno 20:30",
        "Solo con reserva previa (14 cupos)",
      ],
      credit: "ESENCIA O · BY VITIÑO",
    },
  },
  en: {
    nav: {
      history: "HISTORY",
      menu: "12 COURSES",
      reservations: "RESERVATIONS",
      contact: "CONTACT",
      route: "THE ROUTE",
    },
    hero: {
      location: "CLANDESTINE TABLE · SANTIAGO, CHILE",
      handle: "@VITINO_EO",
      scrollHint: "SCROLL",
    },
    home: {
      verticalLines: [
        "A LONGITUDINAL",
        "JOURNEY THROUGH",
        "CHILE'S ORGANIC",
        "ORIGINS",
      ],
      manifestoQuote:
        "Nourishment is the foundation for caring for nature; at our secret table, Chile converges from its purest origin",
      manifestoLeft:
        "Guided by Chile's longitudinal biodiversity and unadulterated raw ingredients, we craft a 12-course clandestine dinner connecting the Pacific coast, fertile valleys, the Andes, and southern old-growth forests.",
      manifestoRight:
        "We tell stories born from direct dialogue with organic farmers, artisanal fishers, foragers, and seed guardians. Each course is a living map of season, soil, and human craft.",
      esenciaHeading: "ESENCIA O",
      esenciaP1:
        "We interpret Chile's organic richness through closed-door clandestine dinners for just fourteen guests per gathering. The exact address is disclosed twenty-four hours prior, welcoming guests into a quiet, unmediated table.",
      esenciaP2:
        "Led by Vitiño, the project is rooted in cooking exclusively with agroecological produce, respectful wild foraging, and direct traceability to the people who steward the land.",
      experiencesCta: "EXPERIENCES",
      reservationsCta: "BOOK A SEAT",
      routeHeading: "THE ROUTE",
      routeP1:
        "La Ruta de Vitiño is our living field-research archive. We travel across Chile from Valparaíso to Magallanes documenting ingredients at their source: heirloom Limache tomatoes, burrowing mud crayfish, wild Chilean hazelnuts, organic pasture-raised meat, motemei, and fossilized picoyo wood.",
      routeP2:
        "In collaboration with farmers, local communities, artisans, and fellow chefs across the country, every expedition shapes our twelve courses and honors the guardians of Chilean biodiversity.",
      routeCta: "EXPLORE THE ROUTE",
      instagramCta: "@LA_RUTA_DE_VITINO",
    },
    reservations: {
      heading: "EXPERIENCES",
      experiences: [
        {
          number: "01",
          title: "CLANDESTINE DINNER · 12 COURSES",
          summary:
            "3.5 hours approx. An organic journey across 12 Chilean territories at a secret 14-seat table.",
          href: "/menu",
        },
        {
          number: "02",
          title: "ORIGIN IMMERSION + 12 COURSES",
          summary:
            "5.5 hours approx. Pre-service kitchen access, heirloom seed table, forest ferments, and full dinner.",
          href: "/la-ruta",
        },
        {
          number: "03",
          title: "PRIVATE CLANDESTINE TABLE",
          summary:
            "Closed-door gathering for 8 to 14 guests, curated directly with Vitiño around the current harvest.",
          href: "#solicitud",
        },
      ],
      bookNow: "REQUEST A SEAT",
      policyHeading: "RESERVATIONS",
      policyP1:
        "Our clandestine dinners take place in limited editions from Thursday to Saturday, with a single seating at 20:30 and a maximum capacity of 14 guests per evening.",
      policyP2:
        "The secret location in Santiago and arrival notes are sent via email and direct message 24 hours before dinner.",
      policyP3:
        "The entire menu is 100% organic and seasonal. For private tables or dietary adaptations, please let us know at least 72 hours in advance at reservas@esenciao.cl.",
      formHeading: "SEAT REQUEST",
      formIntro:
        "Choose an upcoming edition to request your seat at the secret table. We will confirm availability and send coordinates by email.",
      editions: [
        {
          id: "ed-01",
          dateLabel: "Thursday Jan 07 · 20:30",
          season: "Austral Summer Edition",
          seatsLeft: 4,
        },
        {
          id: "ed-02",
          dateLabel: "Friday Jan 08 · 20:30",
          season: "Austral Summer Edition",
          seatsLeft: 2,
        },
        {
          id: "ed-03",
          dateLabel: "Saturday Jan 09 · 20:30",
          season: "Forest & Coast Edition",
          seatsLeft: 6,
        },
        {
          id: "ed-04",
          dateLabel: "Friday Jan 15 · 20:30",
          season: "Forest & Coast Edition",
          seatsLeft: 8,
        },
      ],
      fields: {
        edition: "AVAILABLE EDITION",
        experience: "EXPERIENCE",
        guests: "GUESTS",
        pairing: "PAIRING",
        name: "FULL NAME",
        email: "EMAIL ADDRESS",
        phone: "WHATSAPP / PHONE",
        notes: "DIETARY NOTES OR ALLERGIES",
        notesPlaceholder: "Allergies, plant-based menu request, or special occasion...",
        submit: "REQUEST RESERVATION",
      },
      seatsAvailable: "seats left",
      confirmedTitle: "REQUEST RECEIVED",
      confirmedBody:
        "We have registered your request for the clandestine table. Our team will confirm availability and send pre-dinner notes shortly. Exact secret coordinates are shared 24 hours before service.",
      confirmedCodeLabel: "REFERENCE CODE",
      confirmedReset: "SUBMIT ANOTHER REQUEST",
    },
    menu: {
      heading: "TERRITORY AT ORIGIN",
      subtitle:
        "A clandestine 12-course tasting menu crafted from 100% organic Chilean ingredients, traversing coast, valley, mountain, and southern forest. Each moment honors an ecosystem, its season, and the people who protect it.",
      price: "$115,000 CLP per person",
      coursesLabel: "THE TWELVE COURSES",
      courses: [
        {
          number: "01",
          region: "VALPARAÍSO · COAST",
          coordinates: "33°02'S · 71°37'W",
          title: "Artisanal bonito",
          description:
            "Light sea-salt cure, chilled cochayuyo kelp emulsion, wild fennel oil, and coastal shoots.",
          originNote: "Small-boat cove fishing and responsible coastal foraging.",
        },
        {
          number: "02",
          region: "LIMACHE · VALLEY",
          coordinates: "32°59'S · 71°15'W",
          title: "Heirloom Limache tomato",
          description:
            "Sun-clarified consommé, skins macerated in heritage grape vinegar, organic basil, and garlic blossom.",
          originNote: "Chemical-free heritage seeds safeguarded by local valley growers.",
        },
        {
          number: "03",
          region: "METROPOLITANA · GARDEN",
          coordinates: "33°26'S · 70°34'W",
          title: "Seasonal roots & seeds",
          description:
            "Heirloom carrots and turnips slow-roasted in embers, activated seed cream, and bitter greens.",
          originNote: "Harvested directly from local agroecological organic farms.",
        },
        {
          number: "04",
          region: "MAULE · VILCHES",
          coordinates: "35°36'S · 71°04'W",
          title: "Mud crayfish & mountain stream",
          description:
            "Roasted shell broth, gently warmed tail, stream herbs, and crisp Andean minerality.",
          originNote: "Rural Maule foraging heritage honoring countryside traditions.",
        },
        {
          number: "05",
          region: "ÑUBLE · COIHUECO",
          coordinates: "36°37'S · 71°49'W",
          title: "Slow craft & hillside",
          description:
            "Minimal-intervention artisanal cured slice, lacto-fermented wild pear, and boldo leaf oil.",
          originNote: "Slow rural curing and whole-product stewardship.",
        },
        {
          number: "06",
          region: "ARAUCANÍA · UNDERSTORY",
          coordinates: "38°44'S · 72°35'W",
          title: "Wild hazelnut · Üñey Ka Füdkü",
          description:
            "Warm toasted native hazelnut butter, tender araucaria pine nut, forest mushrooms, and bark infusion.",
          originNote: "Forest-to-plate collaboration with Mapuche gatherers and guardians.",
        },
        {
          number: "07",
          region: "ARAUCANÍA · PICOYO",
          coordinates: "38°55'S · 71°43'W",
          title: "Resin smoke & edible flora",
          description:
            "Winter vegetables delicately smoked over fossilized picoyo resin wood, raw ulmo honey, and cultivated flowers.",
          originNote: "Ancient Araucaria araucana resin wood and organic southern blooms.",
        },
        {
          number: "08",
          region: "LOS RÍOS · VALDIVIAN FOREST",
          coordinates: "39°48'S · 73°14'W",
          title: "Rainforest fungi & ferments",
          description:
            "Wild mushrooms glazed in native legume miso, cured pasture egg yolk, and damp forest leaves.",
          originNote: "Living ferments and seasonal temperate rainforest foraging.",
        },
        {
          number: "09",
          region: "LOS LAGOS · PASTURE",
          coordinates: "41°28'S · 72°56'W",
          title: "Organic free-range pasture",
          description:
            "Dry-aged cut over clean embers, 24-hour bone reduction, black Chiloé garlic purée, and wild herbs.",
          originNote: "Certified organic pasture-raised ranching in southern Chile.",
        },
        {
          number: "10",
          region: "CHILOÉ · ARCHIPELAGO",
          coordinates: "42°28'S · 73°46'W",
          title: "Native potato, luche & murta",
          description:
            "Three textures of dry-farmed heritage potatoes, crisp luche seaweed, and bright wild southern berries.",
          originNote: "Insular biodiversity and ancestral archipelago agriculture.",
        },
        {
          number: "11",
          region: "AYSÉN & MAGALLANES · AUSTRAL",
          coordinates: "51°43'S · 72°30'W",
          title: "Andean snow & calafate",
          description:
            "Crystalline mountain-snow granita, cold-extracted wild calafate berry, and water mint.",
          originNote: "Inspired by artisanal snow ice and sub-Antarctic flora.",
        },
        {
          number: "12",
          region: "ÑUKE MAPU · FINALE",
          coordinates: "ORIGIN · SEED",
          title: "Motemei, hazelnut milk & forest tea",
          description:
            "Ash-simmered colonial hominy corn, warm toasted hazelnut emulsion, and living native herbal infusion.",
          originNote: "Ancestral memory, seed sovereignty, and gratitude to the earth.",
        },
      ],
      pairingHeading: "PAIRING",
      pairings: [
        {
          title: "ROOTS & FERMENTS · ALCOHOL-FREE",
          description:
            "House-crafted botanical elixirs: cold infusions, forest kombuchas, native flower hydrosols, and root & bark extracts.",
          price: "$42,000 CLP per person",
        },
        {
          title: "ORGANIC TERROIR WINES",
          description:
            "Small Chilean growers working in organic and biodynamic dry-farmed heritage vines, natural ciders, and wild fermentations.",
          price: "$58,000 CLP per person",
        },
        {
          title: "ESENCIA O BALANCE",
          description:
            "A curated dialogue between minimal-intervention Chilean wines and alcohol-free botanical extracts developed in our kitchen.",
          price: "$52,000 CLP per person",
        },
      ],
      bookButton: "REQUEST RESERVATION",
    },
    route: {
      heading: "ORIGIN IMMERSION",
      kicker: "5.5 HOURS APPROX. · FOREST TO PLATE",
      summary:
        "Direct access to Vitiño's creative and territorial universe before the clandestine table opens. An intimate walkthrough of our heirloom seed pantry, ferment cellar, native woods, and kitchen prep, culminating in the full 12-course dinner and pairing.",
      inclusionsTitle: "THE EXPERIENCE INCLUDES",
      inclusions: [
        "Private welcome at the secret space with a seasonal wild botanical infusion",
        "Origin table: heirloom seeds, fossilized picoyo wood, and the month's field harvest",
        "Tasting inside our cellar of living ferments, native vinegars, and floral extracts",
        "Pre-service kitchen tasting alongside Vitiño",
        "Full clandestine dinner: Territory at Origin (12 organic courses)",
        "Choice of pairing (Organic Wines, Balance, or Roots & Ferments alcohol-free)",
      ],
      price: "$185,000 CLP per person",
      bookButton: "BOOK IMMERSION",
      territoriesHeading: "TERRITORY LOGBOOK",
      territoriesIntro:
        "Inspired by @la_ruta_de_vitino, our field research documents ten regions of Chile to bring living, honest ingredients to the table.",
      territories: [
        {
          number: "01",
          region: "Valparaíso",
          element: "Artisanal bonito & coastal gardens",
          note: "Small-boat fishing and organic hillside farming overlooking the Pacific.",
        },
        {
          number: "02",
          region: "Metropolitana",
          element: "Organic markets & collaborative kitchens",
          note: "Alliances with agroecological growers, master woodworkers, and chefs.",
        },
        {
          number: "03",
          region: "Maule",
          element: "Mud crayfish & mountain snow ice",
          note: "Living rural traditions between Talca streams and the Vilches Andes.",
        },
        {
          number: "04",
          region: "Ñuble",
          element: "Countryside craft & slow curing",
          note: "Preserving rural preservation techniques in Coihueco and surrounding valleys.",
        },
        {
          number: "05",
          region: "Araucanía",
          element: "Wild hazelnut, picoyo & native blooms",
          note: "Stewardship of Ñuke Mapu, araucaria forest foraging, and edible flora.",
        },
        {
          number: "06",
          region: "Los Ríos",
          element: "Rainforest mushrooms & ferments",
          note: "Fungal biodiversity and aromatic barks of the Valdivian temperate rainforest.",
        },
        {
          number: "07",
          region: "Los Lagos",
          element: "Organic free-range pasture meat",
          note: "Chemical-free regenerative pastures aligned with natural cycles.",
        },
        {
          number: "08",
          region: "Chiloé",
          element: "Native potatoes, kelp & southern berries",
          note: "Island agricultural heritage, wild murta berries, and tidal seaweeds.",
        },
        {
          number: "09",
          region: "Aysén",
          element: "Glacial waters & austral shoots",
          note: "Pure Patagonian waters and brief cold-summer harvests.",
        },
        {
          number: "10",
          region: "Magallanes",
          element: "Wild calafate & southern edge",
          note: "Wind-resilient sub-Antarctic berries closing the longitudinal route.",
        },
      ],
      faqHeading: "FAQ.",
      faqs: [
        {
          question: "How does a clandestine dinner at Esencia O work?",
          answer:
            "We open a single intimate table for up to 14 guests inside a private space in Santiago. Everyone begins together at 20:30 to experience all 12 courses in sync with the kitchen and the story of each territory.",
        },
        {
          question: "When and how do I receive the secret address?",
          answer:
            "Once your seat is confirmed, we send the exact address, entry details, and arrival notes by email and WhatsApp exactly 24 hours prior to dinner.",
        },
        {
          question: "Is the entire menu 100% organic?",
          answer:
            "Yes. We cook exclusively with agroecological produce, certified organic farms, responsible artisanal fishing, and low-impact wild foraging traced directly through La Ruta de Vitiño.",
        },
        {
          question: "Do you accommodate allergies or plant-based diets?",
          answer:
            "We can adapt the entire 12-course journey to vegetarian, plant-based, or allergen-free preferences with at least 72 hours' notice when submitting your request.",
        },
        {
          question: "Can I book a private clandestine table?",
          answer:
            "Yes. We host closed-door private dinners for 8 to 14 guests on custom dates, curated directly with Vitiño around seasonal harvests.",
        },
      ],
    },
    contact: {
      heading: "CONTACT",
      blocks: [
        {
          label: "LOCATION",
          lines: [
            { text: "Clandestine Table · Secret coordinates" },
            { text: "Santiago, Metropolitan Region (Chile)" },
            { text: "Address revealed 24 h prior to each dinner." },
          ],
        },
        {
          label: "RESERVATIONS",
          lines: [
            { text: "reservas@esenciao.cl", href: "mailto:reservas@esenciao.cl" },
          ],
        },
        {
          label: "SOCIAL MEDIA",
          lines: [
            { text: "@vitino_eo", href: "https://www.instagram.com/vitino_eo/" },
            {
              text: "@la_ruta_de_vitino",
              href: "https://www.instagram.com/la_ruta_de_vitino/",
            },
          ],
        },
        {
          label: "PRODUCERS & PROJECTS",
          lines: [
            { text: "origen@esenciao.cl", href: "mailto:origen@esenciao.cl" },
          ],
        },
      ],
      clandestineNote:
        "If you are an organic farmer, forager, artisan, or seed guardian anywhere in Chile, write to us. Our table begins in your territory.",
    },
    footer: {
      col1Links: [
        { label: "History & Origin", href: "/#historia" },
        { label: "12-Course Menu", href: "/menu" },
        { label: "La Ruta de Vitiño", href: "/la-ruta" },
        { label: "Reservation Policy", href: "/reservas" },
      ],
      address: "Clandestine Table · Santiago, Chile.",
      contactLine: "reservas@esenciao.cl",
      scheduleTitle: "Clandestine Dinners",
      scheduleLines: [
        "Thursday to Saturday",
        "Doors 20:00 · Single seating 20:30",
        "By reservation only (14 seats)",
      ],
      credit: "ESENCIA O · BY VITIÑO",
    },
  },
};
