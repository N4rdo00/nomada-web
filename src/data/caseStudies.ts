export type CaseStudy = {
  slug: string;
  client: string;
  logo: string;
  industry: { es: string; en: string };
  headline: { es: string; en: string };
  summary: { es: string; en: string };
  challenge: {
    intro: { es: string; en: string };
    items: { es: string[]; en: string[] };
  };
  sections: {
    title: { es: string; en: string };
    content: { es: string; en: string };
    items?: { es: string[]; en: string[] };
  }[];
  results: {
    title: { es: string; en: string };
    items: { es: string[]; en: string[] };
  }[];
  whyItMatters: { es: string; en: string };
  capabilities: { es: string[]; en: string[] };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "savegre",
    client: "Savegre Hotel Natural Reserve & Spa",
    logo: "/clients/savegre.jpeg",
    industry: { es: "Hospitalidad", en: "Hospitality" },
    headline: {
      es: "Transformación de operaciones de inventario en Savegre Hotel Natural Reserve & Spa",
      en: "Transforming Inventory Operations at Savegre Hotel Natural Reserve & Spa",
    },
    summary: {
      es: "Un ecosistema de gestión de suministros más inteligente, rápido y escalable, diseñado para las demandas de una operación hotelera de clase mundial.",
      en: "A smarter, faster, and more scalable supply management ecosystem built to meet the demands of a world-class hospitality operation.",
    },
    challenge: {
      intro: {
        es: "A medida que las operaciones se expandían, Savegre requería un enfoque más eficiente y basado en datos para el control de inventario, compras y coordinación interna de suministros.",
        en: "As operations expanded, Savegre required a more efficient and data-driven approach to inventory control, purchasing, and internal supply coordination.",
      },
      items: {
        es: [
          "Mejorar la visibilidad del inventario en tiempo real",
          "Reducir ineficiencias operativas",
          "Automatizar procesos de reabastecimiento",
          "Estandarizar flujos de trabajo entre departamentos",
          "Fortalecer la trazabilidad y control operativo",
        ],
        en: [
          "Improve inventory visibility in real time",
          "Reduce operational inefficiencies",
          "Automate replenishment processes",
          "Standardize workflows across departments",
          "Strengthen traceability and operational control",
        ],
      },
    },
    sections: [
      {
        title: {
          es: "Automatización inteligente de inventario",
          en: "Intelligent Inventory Automation",
        },
        content: {
          es: "Implementamos una estructura dinámica de gestión de inventario basada en niveles mínimos de stock, umbrales máximos y puntos de reorden automatizados, creando un sistema de reabastecimiento más proactivo.",
          en: "We implemented a dynamic inventory management structure based on minimum stock levels, maximum stock thresholds, and automated reorder points, creating a more proactive replenishment system.",
        },
      },
      {
        title: {
          es: "Estandarización de compras y flujos de trabajo",
          en: "Procurement & Workflow Standardization",
        },
        content: {
          es: "Rediseñamos el proceso interno de compras y requisiciones creando flujos de trabajo operativos estandarizados para solicitudes departamentales, órdenes de compra a proveedores y controles de recepción.",
          en: "We redesigned the internal purchasing and requisition process by creating standardized operational workflows for department requests, supplier purchase orders, and receiving controls.",
        },
      },
      {
        title: {
          es: "Integración de operaciones digitales",
          en: "Digital Operations Integration",
        },
        content: {
          es: "Al integrar el sistema de inventario Monolith del hotel con herramientas avanzadas de seguimiento y análisis operativo, Savegre obtuvo acceso más rápido a datos operativos y mejor soporte para decisiones de compra.",
          en: "By integrating the hotel's Monolith inventory system with advanced operational tracking and analytics tools, Savegre gained faster access to operational data and better purchasing decision support.",
        },
      },
      {
        title: {
          es: "Optimización de almacén e inventario",
          en: "Warehouse & Inventory Optimization",
        },
        content: {
          es: "Implementamos una metodología de segmentación de inventario basada en rotación de productos y criticidad operativa, mejorando la organización del almacén y la eficiencia de picking y reabastecimiento.",
          en: "We implemented an inventory segmentation methodology based on product rotation and operational criticality, improving warehouse organization and picking and replenishment efficiency.",
        },
      },
      {
        title: {
          es: "Trazabilidad y control operativo",
          en: "Traceability & Operational Control",
        },
        content: {
          es: "Desarrollamos registros estandarizados y sistemas de monitoreo para recepción de productos, control de perecederos, seguimiento de inventario departamental y monitoreo de almacenamiento en frío.",
          en: "We developed standardized logs and monitoring systems for product receiving, perishable goods control, department-level inventory tracking, and cold storage monitoring.",
        },
      },
    ],
    results: [
      {
        title: {
          es: "Mejoras operativas",
          en: "Operational Improvements",
        },
        items: {
          es: [
            "Flujos de reabastecimiento más rápidos y automatizados",
            "Mejor sincronización entre consumo y suministro",
            "Reducción de carga administrativa",
            "Mayor precisión de inventario",
          ],
          en: [
            "Faster and more automated replenishment workflows",
            "Better synchronization between consumption and supply",
            "Reduced administrative workload",
            "Increased inventory precision",
          ],
        },
      },
      {
        title: {
          es: "Mejoras estratégicas",
          en: "Strategic Improvements",
        },
        items: {
          es: [
            "Infraestructura operativa escalable",
            "Mejores capacidades de pronóstico y compras",
            "Operaciones más eficientes basadas en datos",
            "Sostenibilidad operativa a largo plazo",
          ],
          en: [
            "Scalable operational infrastructure",
            "Stronger forecasting and purchasing capabilities",
            "More efficient, data-driven operations",
            "Improved long-term operational sustainability",
          ],
        },
      },
    ],
    whyItMatters: {
      es: "En Savegre, Nomada Ops no simplemente implementó herramientas operativas — diseñamos un sistema operativo escalable para soportar el crecimiento, la eficiencia y una toma de decisiones más inteligente.",
      en: "At Savegre, Nomada Ops did not simply implement operational tools — we engineered a scalable operational system designed to support growth, efficiency, and smarter decision-making.",
    },
    capabilities: {
      es: [
        "Automatización de inventario",
        "Estandarización de procesos",
        "Integración de sistemas",
        "Optimización de almacén",
        "Control operativo",
      ],
      en: [
        "Inventory automation",
        "Process standardization",
        "Systems integration",
        "Warehouse optimization",
        "Operational control",
      ],
    },
  },
  {
    slug: "girya",
    client: "Girya Mindful Strength",
    logo: "/clients/girya.png",
    industry: { es: "Fitness & Bienestar", en: "Fitness & Wellness" },
    headline: {
      es: "Transformación de comercio digital para Girya Mindful Strength",
      en: "Digital Commerce Transformation for Girya Mindful Strength",
    },
    summary: {
      es: "Un ecosistema digital completamente integrado diseñado para soportar crecimiento, automatización y una experiencia premium para el cliente.",
      en: "A fully integrated operational and commerce platform designed to support growth, automation, and a premium customer experience.",
    },
    challenge: {
      intro: {
        es: "El crecimiento de Girya creó la necesidad de un ecosistema digital centralizado que pudiera soportar ventas en línea, automatizar flujos operativos y entregar una experiencia digital premium.",
        en: "Girya's growth created the need for a centralized digital ecosystem that could support online sales, automate operational workflows, and deliver a premium digital experience.",
      },
      items: {
        es: [
          "Soportar ventas de productos y servicios en línea",
          "Automatizar flujos de trabajo operativos",
          "Simplificar interacciones con clientes",
          "Mejorar escalabilidad y eficiencia operativa",
          "Entregar una experiencia digital premium alineada con la marca",
        ],
        en: [
          "Support online product and service sales",
          "Automate operational workflows",
          "Simplify customer interactions",
          "Improve scalability and operational efficiency",
          "Deliver a premium digital experience aligned with the brand",
        ],
      },
    },
    sections: [
      {
        title: {
          es: "Desarrollo web personalizado",
          en: "Custom Web Development",
        },
        content: {
          es: "Diseñamos y desarrollamos un sitio web completamente personalizado, adaptado a la identidad de marca de Girya, el recorrido del cliente y la estructura operativa, combinando rendimiento, usabilidad y diseño moderno.",
          en: "We designed and developed a fully customized website tailored to Girya's brand identity, customer journey, and operational structure, combining performance, usability, and modern design.",
        },
      },
      {
        title: {
          es: "Marketplace completamente integrado",
          en: "Fully Integrated Marketplace",
        },
        content: {
          es: "Se desarrolló un ecosistema de marketplace completo que permite a los clientes explorar, comprar e interactuar con los servicios y productos de Girya dentro de una plataforma unificada con flujos de compra automatizados.",
          en: "A complete marketplace ecosystem was developed to allow customers to seamlessly explore, purchase, and interact with Girya's services and products within a unified platform with automated purchase flows.",
        },
      },
      {
        title: {
          es: "Automatización operativa",
          en: "Operational Automation",
        },
        content: {
          es: "Implementamos flujos de trabajo automatizados en toda la plataforma para mejorar la eficiencia en gestión de clientes, procesamiento de pedidos, coordinación de servicios y seguimiento operativo.",
          en: "We implemented automated workflows across the platform to improve efficiency in customer management, order processing, service coordination, and operational tracking.",
        },
      },
      {
        title: {
          es: "Pagos digitales integrados",
          en: "Integrated Digital Payments",
        },
        content: {
          es: "La plataforma incorporó un entorno de pagos en línea moderno diseñado para velocidad, confiabilidad y seguridad, permitiendo experiencias de checkout rápidas y sin fricción.",
          en: "The platform incorporated a modern online payment environment designed around speed, reliability, and security, allowing fast and frictionless checkout experiences.",
        },
      },
    ],
    results: [
      {
        title: {
          es: "Impacto en el negocio",
          en: "Business Impact",
        },
        items: {
          es: [
            "Posicionamiento digital de marca más fuerte",
            "Infraestructura de comercio en línea escalable",
            "Mejor eficiencia operativa",
            "Experiencia de cliente mejorada",
            "Mayor automatización en flujos de trabajo",
          ],
          en: [
            "Stronger digital brand positioning",
            "Scalable online commerce infrastructure",
            "Improved operational efficiency",
            "Enhanced customer experience",
            "Increased automation across workflows",
          ],
        },
      },
    ],
    whyItMatters: {
      es: "Más que entregar un sitio web estándar, Nomada Ops diseñó una operación digital para ayudar a Girya a escalar más eficientemente y crear una experiencia premium para su comunidad en crecimiento.",
      en: "Rather than delivering a standard website, Nomada Ops engineered a digital operation designed to help Girya scale more efficiently and create a premium experience for its growing community.",
    },
    capabilities: {
      es: [
        "Desarrollo web",
        "Sistemas de automatización",
        "Estrategia operativa",
        "Infraestructura de comercio digital",
        "Soluciones tecnológicas escalables",
      ],
      en: [
        "Web development",
        "Automation systems",
        "Operational strategy",
        "Digital commerce infrastructure",
        "Scalable technology solutions",
      ],
    },
  },
  {
    slug: "shipzone",
    client: "Ship Zone",
    logo: "/clients/shipzone.png",
    industry: { es: "Logística & eCommerce", en: "Logistics & eCommerce" },
    headline: {
      es: "Consultoría en tecnología logística para Ship Zone",
      en: "Logistics Technology Consulting for Ship Zone",
    },
    summary: {
      es: "Optimización de operaciones logísticas digitales y experiencia del cliente a través de consultoría enfocada en eficiencia operativa y estrategia de infraestructura digital.",
      en: "Optimizing digital logistics operations and customer experience through consulting focused on operational efficiency and digital infrastructure strategy.",
    },
    challenge: {
      intro: {
        es: "Como empresa de logística y envíos eCommerce en crecimiento, Ship Zone requería sistemas más escalables y eficientes capaces de mejorar la visibilidad de envíos y la coordinación operativa.",
        en: "As a growing logistics and eCommerce shipping company, Ship Zone required more scalable and efficient systems capable of improving shipment visibility and operational coordination.",
      },
      items: {
        es: [
          "Mejorar la visibilidad de envíos",
          "Optimizar flujos de seguimiento",
          "Mejorar la experiencia de seguimiento del cliente",
          "Aumentar la eficiencia operativa",
          "Soportar escalabilidad en operaciones logísticas",
        ],
        en: [
          "Improve shipment visibility",
          "Optimize tracking workflows",
          "Enhance customer tracking experience",
          "Increase operational efficiency",
          "Support scalability across logistics operations",
        ],
      },
    },
    sections: [
      {
        title: {
          es: "Optimización del sistema de seguimiento de pedidos",
          en: "Order Tracking System Optimization",
        },
        content: {
          es: "Proporcionamos servicios de consultoría enfocados en mejorar la estructura y usabilidad del sistema de seguimiento de pedidos de Ship Zone, creando una experiencia de seguimiento más intuitiva y confiable.",
          en: "We provided consulting services focused on improving the structure and usability of Ship Zone's order tracking system, creating a more intuitive and reliable tracking experience.",
        },
      },
      {
        title: {
          es: "Consultoría de infraestructura digital y sitio web",
          en: "Digital Infrastructure & Website Consulting",
        },
        content: {
          es: "Asesoramos en la optimización de la presencia digital de Ship Zone y la experiencia de interacción con el cliente, alineando los sistemas operativos con una estructura digital más moderna y escalable.",
          en: "We advised on the optimization of Ship Zone's digital presence and customer interaction experience, aligning operational systems with a more modern and scalable digital structure.",
        },
      },
    ],
    results: [
      {
        title: {
          es: "Resultados e impacto",
          en: "Results & Impact",
        },
        items: {
          es: [
            "Mejor visibilidad de flujos logísticos",
            "Mejor experiencia de seguimiento para clientes",
            "Procesos operativos más eficientes",
            "Mayor escalabilidad de infraestructura digital",
            "Posicionamiento digital de marca mejorado",
          ],
          en: [
            "Improved logistics workflow visibility",
            "Better customer tracking experience",
            "More efficient operational processes",
            "Stronger digital infrastructure scalability",
            "Enhanced digital brand positioning",
          ],
        },
      },
    ],
    whyItMatters: {
      es: "El proyecto de Ship Zone refleja la capacidad de Nomada Ops de combinar consultoría operativa, optimización logística y estrategia digital en soluciones escalables para negocios operativos modernos.",
      en: "The Ship Zone project reflects Nomada Ops' ability to combine operational consulting, logistics optimization, and digital strategy into scalable solutions for modern operational businesses.",
    },
    capabilities: {
      es: [
        "Consultoría operativa",
        "Optimización logística",
        "Estrategia digital",
        "Experiencia de usuario",
      ],
      en: [
        "Operational consulting",
        "Logistics optimization",
        "Digital strategy",
        "User experience",
      ],
    },
  },
  {
    slug: "frutidota",
    client: "FrutiDota",
    logo: "/clients/frutidota.svg",
    industry: {
      es: "Producción de alimentos",
      en: "Food Production",
    },
    headline: {
      es: "Automatización operativa y transformación digital para FrutiDota",
      en: "Operational Automation & Digital Transformation for FrutiDota",
    },
    summary: {
      es: "Un ecosistema operativo escalable para una marca de producción de alimentos en crecimiento, combinando optimización de procesos, automatización e integraciones API en un plan de transformación de tres fases.",
      en: "A scalable operational ecosystem for a growing food production brand, combining process optimization, automation, and API integrations in a three-phase transformation roadmap.",
    },
    challenge: {
      intro: {
        es: "Como productor en crecimiento de smoothies, fruta congelada y productos deshidratados, FrutiDota necesitaba pasar de operaciones reactivas a un sistema más estructurado y basado en tecnología.",
        en: "As a growing producer of smoothies, frozen fruit, and dehydrated products, FrutiDota needed to move from reactive operations to a more structured and technology-driven system.",
      },
      items: {
        es: [
          "Documentación y estandarización de procesos",
          "Estructura de gestión y control de inventario",
          "Optimización de flujos de producción",
          "Automatización de procesos de inventario y pedidos",
          "Desarrollo de infraestructura digital escalable",
        ],
        en: [
          "Process documentation and standardization",
          "Inventory management structure and controls",
          "Production workflow optimization",
          "Inventory and order automation",
          "Scalable digital infrastructure development",
        ],
      },
    },
    sections: [
      {
        title: {
          es: "Fase 1: Documentación, inventario y automatización de producción",
          en: "Phase 1: Documentation, Inventory & Production Automation",
        },
        content: {
          es: "La primera fase se centró en organizar y estandarizar la base operativa de FrutiDota dentro de la planta de producción, incluyendo manuales de procesos alineados con principios ISO 9001.",
          en: "The first phase focused on organizing and standardizing FrutiDota's operational foundation inside the production plant, including process manuals aligned with ISO 9001 principles.",
        },
        items: {
          es: [
            "Mejor seguimiento y control de inventario",
            "Reducción de ineficiencias operativas",
            "Mejor planificación de compras",
            "Flujos de producción más organizados",
            "Procedimientos operativos estandarizados",
          ],
          en: [
            "Better inventory tracking and control",
            "Reduced operational inefficiencies",
            "Improved purchasing planning",
            "More organized production workflows",
            "Standardized operational procedures",
          ],
        },
      },
      {
        title: {
          es: "Fase 2: Integración API de WhatsApp y comunicación inteligente de inventario",
          en: "Phase 2: WhatsApp API Integration & Smart Inventory Communication",
        },
        content: {
          es: "FrutiDota está actualmente en la Fase 2, enfocada en integrar flujos de pedidos de clientes directamente en el ecosistema operativo a través de automatización API, conectando pedidos confirmados con el dashboard operativo y el sistema de inventario.",
          en: "FrutiDota is currently in Phase 2, focused on integrating customer ordering workflows directly into the operational ecosystem through API automation, connecting confirmed orders with the operational dashboard and inventory system.",
        },
      },
      {
        title: {
          es: "Fase 3: Plataforma digital completa y ecosistema de gestión empresarial",
          en: "Phase 3: Full Digital Platform & Business Management Ecosystem",
        },
        content: {
          es: "La fase final se centra en el desarrollo de la plataforma digital completa de FrutiDota: desarrollo web, portal de administración centralizado, dashboard de inventario, gestión de pedidos activos y analítica operativa.",
          en: "The final phase focuses on developing FrutiDota's complete digital platform: web development, centralized admin portal, inventory dashboard, active order management, and operational analytics.",
        },
      },
    ],
    results: [
      {
        title: {
          es: "Mejoras operativas",
          en: "Operational Improvements",
        },
        items: {
          es: [
            "Mayor visibilidad y control de inventario",
            "Coordinación de producción y compras más eficiente",
            "Reducción de procesos manuales y fricción operativa",
            "Mejor escalabilidad y organización de flujos de trabajo",
          ],
          en: [
            "Increased inventory visibility and operational control",
            "More efficient production and purchasing coordination",
            "Reduced manual processes and operational friction",
            "Improved scalability and workflow organization",
          ],
        },
      },
      {
        title: {
          es: "Mejoras estratégicas",
          en: "Strategic Improvements",
        },
        items: {
          es: [
            "Transición hacia un ecosistema operativo completamente conectado",
            "Infraestructura escalable preparada para el crecimiento",
            "Gestión operativa impulsada por automatización",
            "Visibilidad basada en datos para stakeholders",
          ],
          en: [
            "Transition toward a fully connected operational ecosystem",
            "Scalable infrastructure prepared for growth",
            "Automation-driven operational management",
            "Data-driven visibility for stakeholders",
          ],
        },
      },
    ],
    whyItMatters: {
      es: "Más que implementar herramientas aisladas, Nomada Ops está construyendo un entorno operativo completamente integrado capaz de conectar producción, inventario, comunicación con clientes y gestión empresarial en un sistema inteligente.",
      en: "Rather than implementing isolated tools, Nomada Ops is building a fully integrated operational environment connecting production, inventory, customer communication, and business management into one intelligent system.",
    },
    capabilities: {
      es: [
        "Consultoría operativa",
        "Sistemas de automatización",
        "Integraciones API",
        "Optimización de inventario",
        "Estructuración de procesos ISO 9001",
        "Estrategia de infraestructura digital",
      ],
      en: [
        "Operational consulting",
        "Automation systems",
        "API integrations",
        "Inventory optimization",
        "ISO 9001 process structuring",
        "Digital infrastructure strategy",
      ],
    },
  },
  {
    slug: "quetzalexperts",
    client: "Quetzal Experts",
    logo: "/clients/quetzalexperts.png",
    industry: { es: "Turismo & Ecoturismo", en: "Tourism & Ecotourism" },
    headline: {
      es: "Desarrollo de experiencia digital para Quetzal Experts",
      en: "Digital Experience Development for Quetzal Experts",
    },
    summary: {
      es: "Una plataforma digital moderna diseñada para fortalecer la presencia en línea y posicionar a la empresa como un operador premium de tours de observación de aves en Costa Rica.",
      en: "A modern digital platform designed to strengthen online presence and position the company as a premium birding tour operator in Costa Rica.",
    },
    challenge: {
      intro: {
        es: "Quetzal Experts necesitaba una plataforma digital capaz de comunicar la calidad de sus experiencias, la biodiversidad de la región y el profesionalismo detrás de sus operaciones guiadas.",
        en: "Quetzal Experts needed a digital platform capable of communicating the quality of its experiences, the biodiversity of the region, and the professionalism behind its guided operations.",
      },
      items: {
        es: [
          "Mostrar las experiencias de tours de aves profesionalmente",
          "Mejorar la visibilidad para viajeros internacionales",
          "Crear una presencia de marca en línea más fuerte",
          "Comunicar la biodiversidad del Valle de Savegre",
          "Entregar una experiencia de cliente más inmersiva",
        ],
        en: [
          "Showcase birding tour experiences professionally",
          "Improve visibility for international travelers",
          "Create a stronger online brand presence",
          "Communicate the biodiversity of the Savegre Valley",
          "Deliver a cleaner and more immersive customer experience",
        ],
      },
    },
    sections: [
      {
        title: {
          es: "Desarrollo web y posicionamiento digital",
          en: "Website Development & Digital Positioning",
        },
        content: {
          es: "Diseñamos y desarrollamos una experiencia digital personalizada enfocada en diseño web moderno y responsivo, narrativa visual centrada en la naturaleza, presentación clara de servicios y mejor navegación e interacción con el cliente.",
          en: "We designed and developed a custom digital experience focused on modern and responsive web design, nature-focused visual storytelling, clear service presentation, and improved user navigation and customer interaction.",
        },
      },
    ],
    results: [
      {
        title: {
          es: "Resultados e impacto",
          en: "Results & Impact",
        },
        items: {
          es: [
            "Presencia digital de marca más fuerte",
            "Experiencia en línea más profesional",
            "Mejor engagement y navegación del cliente",
            "Mejor posicionamiento en el mercado de ecoturismo",
            "Infraestructura digital escalable para crecimiento futuro",
          ],
          en: [
            "Stronger digital brand presence",
            "More professional online experience",
            "Improved customer engagement and navigation",
            "Better positioning within the birding and ecotourism market",
            "Scalable digital infrastructure for future growth",
          ],
        },
      },
    ],
    whyItMatters: {
      es: "El proyecto refleja la capacidad de Nomada Ops de combinar desarrollo web, estrategia de experiencia digital y posicionamiento de marca turística en plataformas modernas para negocios basados en experiencias.",
      en: "The project reflects Nomada Ops' ability to combine website development, digital experience strategy, and tourism brand positioning into modern platforms for experience-based businesses.",
    },
    capabilities: {
      es: [
        "Desarrollo web",
        "Estrategia de experiencia digital",
        "Posicionamiento de marca turística",
        "Narrativa visual",
        "Infraestructura digital escalable",
      ],
      en: [
        "Website development",
        "Digital experience strategy",
        "Tourism brand positioning",
        "Visual storytelling",
        "Scalable digital infrastructure",
      ],
    },
  },
  {
    slug: "csm-ingenieria",
    client: "CSM Ingeniería",
    logo: "/clients/csm.png",
    industry: {
      es: "Ingeniería & Construcción",
      en: "Engineering & Construction",
    },
    headline: {
      es: "Desarrollo de presencia digital para CSM Ingeniería",
      en: "Digital Presence Development for CSM Ingeniería",
    },
    summary: {
      es: "Una identidad digital moderna y profesional alineada con la experiencia en ingeniería, profesionalismo operativo y posicionamiento en la industria de la empresa.",
      en: "A modern and professional digital identity aligned with the company's engineering expertise, operational professionalism, and industry positioning.",
    },
    challenge: {
      intro: {
        es: "CSM Ingeniería requería un sitio web capaz de comunicar claramente sus servicios, experiencia y capacidades técnicas, creando una presencia en línea más fuerte y creíble.",
        en: "CSM Ingeniería required a website capable of clearly communicating its services, experience, and technical capabilities while creating a stronger and more credible online presence.",
      },
      items: {
        es: [
          "Presentar servicios de ingeniería y construcción profesionalmente",
          "Fortalecer credibilidad y posicionamiento de marca en línea",
          "Mejorar navegación y experiencia de usuario",
          "Comunicar experiencia técnica claramente",
          "Crear una presencia digital moderna y escalable",
        ],
        en: [
          "Present engineering and construction services professionally",
          "Strengthen online credibility and brand positioning",
          "Improve customer navigation and user experience",
          "Communicate technical expertise clearly",
          "Create a modern and scalable digital presence",
        ],
      },
    },
    sections: [
      {
        title: {
          es: "Desarrollo web y posicionamiento digital",
          en: "Website Development & Digital Positioning",
        },
        content: {
          es: "Diseñamos y desarrollamos un sitio web personalizado enfocado en diseño web moderno y responsivo, presentación clara de servicios de ingeniería, identidad visual profesional y navegación mejorada.",
          en: "We designed and developed a custom website focused on modern and responsive web design, clear presentation of engineering services, professional visual identity, and improved user navigation.",
        },
      },
    ],
    results: [
      {
        title: {
          es: "Resultados e impacto",
          en: "Results & Impact",
        },
        items: {
          es: [
            "Presencia de marca en línea más fuerte",
            "Experiencia digital más profesional",
            "Mejor comunicación de servicios y capacidades",
            "Mejor interacción y navegación del cliente",
            "Infraestructura web escalable para crecimiento futuro",
          ],
          en: [
            "Stronger online brand presence",
            "More professional digital experience",
            "Improved communication of services and capabilities",
            "Better customer interaction and navigation",
            "Scalable website infrastructure for future growth",
          ],
        },
      },
    ],
    whyItMatters: {
      es: "El proyecto refleja la capacidad de Nomada Ops de combinar desarrollo web, posicionamiento digital profesional y diseño de experiencia de usuario en plataformas digitales modernas para industrias técnicas y operativas.",
      en: "The project reflects Nomada Ops' ability to combine website development, professional digital positioning, and user experience design into modern digital platforms for operational and technical industries.",
    },
    capabilities: {
      es: [
        "Desarrollo web",
        "Posicionamiento digital profesional",
        "Diseño de experiencia de usuario",
        "Infraestructura digital escalable",
        "Estrategia digital de marca",
      ],
      en: [
        "Website development",
        "Professional digital positioning",
        "User experience design",
        "Scalable digital infrastructure",
        "Brand-focused digital strategy",
      ],
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getCaseStudySlugs() {
  return caseStudies.map((cs) => cs.slug);
}
