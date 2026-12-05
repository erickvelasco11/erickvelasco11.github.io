(function () {
  "use strict";

  const translations = {
    en: {
      skip: "Skip to main content",
      "nav.work": "Projects",
      "nav.case": "HughesPro",
      "nav.trajectory": "Trajectory",
      "nav.stack": "Stack & AI",
      "nav.contact": "Contact",
      "nav.cv": "Download CV",
      "hero.eyebrow": "SOFTWARE ENGINEERING / ARTIFICIAL INTELLIGENCE",
      "hero.role": "Technical Lead & Senior Full Stack Developer",
      "hero.summary":
        "Systems and Computing Engineer with 11+ years of experience building web and mobile software. I combine architecture, hands-on development, and team leadership to take solutions into production.",
      "hero.ctaPrimary": "Get in touch",
      "hero.ctaSecondary": "Download CV (PDF)",
      "profile.sub": "Systems & Computing Engineer",
      "profile.lang": "ES Native · EN B2",
      "impact.label": "PRODUCTION IMPACT",
      "impact.years": "11+ yrs",
      "impact.m1.title": "collaborators",
      "impact.m2.title": "users",
      "impact.m3.title": "active users",
      "impact.m3.sub": "CTC Support (~3,000 registered)",
      "specialties.label": "CORE FOCUS",
      "specialties.s1": "Enterprise software",
      "specialties.s2": "Operational automation",
      "specialties.s3": "Applied business AI",
      "specialties.s4": "Team leadership",
      "method.label": "HOW I WORK",
      "method.s1": "Understand the process.",
      "method.s2": "Design the solution.",
      "method.s3": "Build and deploy.",
      "method.s4": "Guide its evolution.",
      "work.kicker": "CURRENT LEADERSHIP · DEC 2023 – PRESENT",
      "work.role": "Founder & Technical Lead",
      "work.desc":
        "I lead a team of six collaborators while architecting proprietary products and tailored software solutions for clients across Colombia, Chile, Canada, and the United States.",
      "regions.co": "Colombia",
      "regions.cl": "Chile",
      "regions.ca": "Canada",
      "regions.us": "United States",
      "p1.meta": "Consulting & Development · Aug 2025 – Present",
      "p1.tags": "COMMERCIAL FLOW · AI · RAG",
      "p1.desc":
        "Centralized the end-to-end journey from prospect to sale and execution, previously scattered across email and WhatsApp. Built MIA—an AI and RAG assistant for prospects—alongside an automated news platform grounded in real information.",
      "p2.meta": "CTC Support · Canada · In production since 2023",
      "p2.tags": "OPERATIONAL CONTROL · WEB & MOBILE",
      "p2.desc":
        "Built the CRM, ERP, and mobile application powering cleaning operations in Montreal. Management gained real-time visibility into clock-ins, clock-outs, location tracking, and service audits. Approximately 500 active users and 3,000 registered accounts, with ongoing on-demand support.",
      "p3.meta": "Proprietary Product · In production",
      "p3.tags": "AUTOMATION · AGENTS · INTEGRATIONS",
      "p3.desc":
        "Production platform serving clients in Colombia and Chile. Connects chatbots, business data, and operational workflows through MCP, RAG, Text-to-SQL, n8n, social networks, and payment gateways.",
      "hughes.kicker": "ARCHITECTURE TO REGIONAL ADOPTION · JUL 2021 – FEB 2026",
      "hughes.role": "Billing Business Analyst",
      "hughes.calloutLabel": "FROM EMPLOYER TO CLIENT",
      "hughes.calloutBody":
        "Today Hughes is a SweetMeSoft client: we continue building new capabilities and supporting HughesPro in production.",
      "hughes.p1.title": "Technical foundation",
      "hughes.p1.body":
        "Designed the architecture and built the backend, frontend, and automations on Azure and Google Cloud for operations, billing, data cleansing, and payments.",
      "hughes.p2.title": "Regional & US adoption",
      "hughes.p2.body":
        "The platform expanded across the region and into the United States. It currently serves over 200 users and continues adding new capabilities.",
      "hughes.p3.title": "Leadership & product evolution",
      "hughes.p3.body":
        "Led a four-person engineering team building on top of the foundation I created, bridging business needs with technical execution.",
      "exp.kicker": "PRIOR EXPERIENCE · 2014 – 2021",
      "exp.title": "Engineering Trajectory",
      "exp.e1.role": "Senior Software Developer",
      "exp.e1.desc": "Full Stack development with .NET and SQL Server; native Android with Java and Kotlin.",
      "exp.e2.role": ".NET Software Developer",
      "exp.e2.desc":
        "Led the team that implemented the company's new internal system using ASP.NET MVC and SQL Server.",
      "exp.e3.role": "Mobile Developer",
      "exp.e3.desc": "Xamarin Android and management applications integrated with Azure.",
      "edu.kicker": "EDUCATION",
      "edu.d1.title": "Systems and Computing Engineering",
      "edu.d1.date": "Jul 2011 – Jun 2018",
      "edu.d2.title": "Technician in Computer Equipment Maintenance",
      "edu.d2.date": "Jul 2010 – Mar 2011",
      "cert.kicker": "CERTIFICATIONS",
      "cert.date": "April 2021",
      "lang.kicker": "LANGUAGES",
      "lang.esLabel": "Spanish",
      "lang.esLevel": "Native",
      "lang.enLabel": "English",
      "stack.kicker": "TECHNICAL CAPABILITIES",
      "stack.title": "Core Stack & Applied AI",
      "stack.note":
        "Production-tested across enterprise billing, logistics, field operations, and multi-agent AI platforms.",
      "stack.c1.title": "Languages & Frameworks",
      "stack.c2.title": "Cloud & Infrastructure",
      "stack.c3.title": "Data & Storage",
      "stack.c4.title": "Artificial Intelligence & Automation",
      "stack.agents": "AI Agents",
      "contact.eyebrow": "LET'S BUILD SOMETHING SOLID",
      "contact.title": "Available for technical leadership, architecture & AI systems.",
      "contact.sub":
        "Based in Bogotá, Colombia — collaborating with teams across Colombia, Chile, Canada, and the United States.",
      "contact.copy": "Copy email",
      "contact.copied": "Email copied",
      "contact.cv": "Download full CV (PDF)",
      "contact.direct": "Direct Contact",
      "contact.profiles": "Profiles",
      "contact.portfolio": "Portfolio",
      "footer.tagline": "Technical Leadership · Software · AI"
    },
    es: {
      skip: "Ir al contenido principal",
      "nav.work": "Proyectos",
      "nav.case": "HughesPro",
      "nav.trajectory": "Trayectoria",
      "nav.stack": "Stack e IA",
      "nav.contact": "Contacto",
      "nav.cv": "Descargar CV",
      "hero.eyebrow": "INGENIERÍA DE SOFTWARE / INTELIGENCIA ARTIFICIAL",
      "hero.role": "Líder técnico y desarrollador Senior Full Stack",
      "hero.summary":
        "Ingeniero de Sistemas y Computación con más de 11 años de experiencia en software web y móvil. Combino arquitectura, desarrollo y liderazgo para llevar soluciones a producción.",
      "hero.ctaPrimary": "Contactar",
      "hero.ctaSecondary": "Descargar CV (PDF)",
      "profile.sub": "Ingeniero de Sistemas y Computación",
      "profile.lang": "ES Nativo · EN B2",
      "impact.label": "IMPACTO EN PRODUCCIÓN",
      "impact.years": "+11 años",
      "impact.m1.title": "colaboradores",
      "impact.m2.title": "usuarios",
      "impact.m3.title": "usuarios activos",
      "impact.m3.sub": "CTC Support (~3.000 registrados)",
      "specialties.label": "ESPECIALIDAD",
      "specialties.s1": "Software empresarial",
      "specialties.s2": "Automatización operativa",
      "specialties.s3": "IA aplicada al negocio",
      "specialties.s4": "Liderazgo de equipos",
      "method.label": "FORMA DE TRABAJAR",
      "method.s1": "Entender el proceso.",
      "method.s2": "Diseñar la solución.",
      "method.s3": "Construir y desplegar.",
      "method.s4": "Acompañar su evolución.",
      "work.kicker": "LIDERAZGO ACTUAL · 12 DIC 2023 – ACTUALIDAD",
      "work.role": "Fundador y líder técnico",
      "work.desc":
        "Lidero seis colaboradores y desarrollo productos propios y soluciones para clientes de Colombia, Chile, Canadá y Estados Unidos.",
      "regions.co": "Colombia",
      "regions.cl": "Chile",
      "regions.ca": "Canadá",
      "regions.us": "Estados Unidos",
      "p1.meta": "Consultoría y desarrollo · ago 2025 – Actualidad",
      "p1.tags": "FLUJO COMERCIAL · IA · RAG",
      "p1.desc":
        "Centralicé el recorrido desde el prospecto hasta la venta y ejecución, antes disperso entre correo y WhatsApp. Desarrollé MIA, con IA y RAG para prospectos, y una plataforma de noticias automatizadas basada en información real.",
      "p2.meta": "CTC Support · Canadá · En uso desde 2023",
      "p2.tags": "CONTROL OPERATIVO · WEB Y MÓVIL",
      "p2.desc":
        "Construí el CRM, ERP y app móvil para la operación de aseo en Montreal. La gerencia ganó visibilidad de entradas, salidas, ubicación y auditorías del servicio. Aproximadamente 500 usuarios activos y 3.000 registrados; soporte puntual actual.",
      "p3.meta": "Producto propio · En producción",
      "p3.tags": "AUTOMATIZACIÓN · AGENTES · INTEGRACIONES",
      "p3.desc":
        "Plataforma en producción con clientes de Colombia y Chile. Integra chatbots, datos y procesos mediante MCP, RAG, Text-to-SQL, n8n, redes sociales y pasarelas de pago.",
      "hughes.kicker": "DE LA ARQUITECTURA A LA ADOPCIÓN REGIONAL · JUL 2021 – 28 FEB 2026",
      "hughes.role": "Billing Business Analyst",
      "hughes.calloutLabel": "DE EMPLEADOR A CLIENTE",
      "hughes.calloutBody":
        "Hoy Hughes es cliente de SweetMeSoft: continuamos desarrollando nuevas funcionalidades y dando soporte a HughesPro.",
      "hughes.p1.title": "Construcción de la base técnica",
      "hughes.p1.body":
        "Diseñé la arquitectura y desarrollé el backend, frontend y automatizaciones sobre Azure y Google Cloud para operación, facturación, limpieza de datos y pagos.",
      "hughes.p2.title": "Adopción regional y en Estados Unidos",
      "hughes.p2.body":
        "La plataforma extendió su uso a la región y EE. UU. Actualmente cuenta con más de 200 usuarios y continúa incorporando funcionalidades.",
      "hughes.p3.title": "Liderazgo y evolución del producto",
      "hughes.p3.body":
        "Lideré un equipo de cuatro personas que construyó sobre la base que desarrollé, conectando las necesidades del negocio con la ejecución técnica.",
      "exp.kicker": "EXPERIENCIA ANTERIOR · 2014 – 2021",
      "exp.title": "Trayectoria en Ingeniería",
      "exp.e1.role": "Desarrollador de Software Senior",
      "exp.e1.desc": "Full Stack con .NET y SQL Server; Android con Java y Kotlin.",
      "exp.e2.role": "Desarrollador de Software .NET",
      "exp.e2.desc":
        "Lideré el equipo que implementó el nuevo sistema interno. ASP.NET MVC y SQL Server.",
      "exp.e3.role": "Desarrollador Móvil",
      "exp.e3.desc": "Xamarin Android y aplicaciones de gestión integradas con Azure.",
      "edu.kicker": "FORMACIÓN",
      "edu.d1.title": "Ingeniería de Sistemas y Computación",
      "edu.d1.date": "jul 2011 – jun 2018",
      "edu.d2.title": "Técnico en Mantenimiento de Equipos de Cómputo",
      "edu.d2.date": "jul 2010 – mar 2011",
      "cert.kicker": "CERTIFICACIONES",
      "cert.date": "abril 2021",
      "lang.kicker": "IDIOMAS",
      "lang.esLabel": "Español",
      "lang.esLevel": "Nativo",
      "lang.enLabel": "Inglés",
      "stack.kicker": "CAPACIDADES TÉCNICAS",
      "stack.title": "Stack Principal e IA Aplicada",
      "stack.note":
        "Experiencia probada en producción en facturación empresarial, logística, operación en campo y plataformas con agentes de IA.",
      "stack.c1.title": "Lenguajes y Frameworks",
      "stack.c2.title": "Cloud e Infraestructura",
      "stack.c3.title": "Datos y Almacenamiento",
      "stack.c4.title": "Inteligencia Artificial y Automatización",
      "stack.agents": "Agentes",
      "contact.eyebrow": "CONSTRUYAMOS ALGO SÓLIDO",
      "contact.title": "Disponible para liderazgo técnico, arquitectura y sistemas con IA.",
      "contact.sub":
        "Desde Bogotá, Colombia — colaborando con equipos en Colombia, Chile, Canadá y Estados Unidos.",
      "contact.copy": "Copiar correo",
      "contact.copied": "Correo copiado",
      "contact.cv": "Descargar CV completo (PDF)",
      "contact.direct": "Contacto Directo",
      "contact.profiles": "Perfiles",
      "contact.portfolio": "Portafolio",
      "footer.tagline": "Liderazgo técnico · Software · IA"
    }
  };

  let currentLang = "en";

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "es" || urlLang === "en") return urlLang;

    try {
      const saved = localStorage.getItem("preferredLang");
      if (saved === "es" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }

    return "en";
  }

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : "en";
    document.documentElement.lang = currentLang;

    const dict = translations[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    try {
      localStorage.setItem("preferredLang", currentLang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Mobile menu
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Copy email to clipboard
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      const labelEl = copyBtn.querySelector("[data-i18n='contact.copy']");
      if (!email || !labelEl) return;

      try {
        await navigator.clipboard.writeText(email);
        labelEl.textContent = translations[currentLang]["contact.copied"];
        setTimeout(() => {
          labelEl.textContent = translations[currentLang]["contact.copy"];
        }, 2000);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  applyLanguage(resolveInitialLang());
})();
