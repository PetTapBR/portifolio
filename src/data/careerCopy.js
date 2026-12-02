// Professional positioning shared by the home, about and contact pages.
export const careerCopy = {
  "pt-BR": {
    title: "Automação de processos e aplicações com IA",
    subtitle: "Transformo rotinas administrativas e operacionais em ferramentas práticas com n8n, Google Apps Script, JavaScript e desenvolvimento assistido por IA.",
    location: "Valência, Espanha · Entrevistas on-line · Disponibilidade para mudança",
    availability: "Busco oportunidades de entrada ou júnior em automação, low-code, integrações, implantação e suporte técnico. Também desenvolvo soluções para empresas.",
    about: "Minha experiência em administração, finanças e distribuição de hortifruti me ajuda a entender pedidos, faturamento, estoque e atendimento. Uso essa vivência para desenvolver sistemas de gestão e automatizar processos com apoio de IA.",
    background: "Tenho formação profissional Full Stack pela Serra Tech e conhecimentos em n8n, Google Apps Script, Google Sheets, HTML, CSS, JavaScript, React, Supabase, PostgreSQL e Docker. Também atuo com manutenção de computadores e celulares e tenho domínio avançado do Pacote Office. Minha graduação em Análise e Desenvolvimento de Sistemas está interrompida.",
    languages: "Português nativo · Espanhol intermediário · Inglês básico",
    highlightTitle: "Da operação à automação",
    highlightText: "Pedidos, planilhas, rotas e gestão: conheça as soluções desenvolvidas a partir de necessidades reais de empresas.",
    projectsTitle: "Automações e sistemas na prática",
    contactTitle: "Vamos conversar sobre uma oportunidade ou projeto?",
    contactText: "Disponível para entrevistas on-line e para conversar sobre automação, integrações, implantação e suporte. Mudança e início a combinar conforme a oportunidade.",
    contactCta: "Entrar em contato",
    cvLabel: "Baixar currículo · Português (PDF)",
    cvUrl: "/cv/rodrigo-ramos-pt.pdf",
    footerText: "Automação, aplicações com IA e sistemas de gestão. Aberto a oportunidades e projetos.",
    caseHighlight: "Automações que conectam pedidos, planilhas e logística, desenvolvidas com base na rotina da operação.",
    caseResult: "Lançamento de pedidos a partir do texto do cliente, com conversão de quantidades e registro na planilha, reduzindo etapas de digitação manual.",
    caseRole: "Minha participação: mapeamento do processo, desenvolvimento das ferramentas e integração entre sistemas. Desenvolvimento assistido por IA, com validação junto à operação.",
  },
  "en-US": {
    title: "Process automation & AI-assisted applications",
    subtitle: "I turn administrative and operational workflows into practical tools with n8n, Google Apps Script, JavaScript and AI-assisted development.",
    location: "Valencia, Spain · Online interviews · Open to relocation",
    availability: "Seeking entry-level or junior roles in automation, low-code, integrations, implementation and technical support. I also build solutions for businesses.",
    about: "My background in administration, finance and produce distribution helps me understand orders, invoicing, inventory and customer service. I use this experience to build management systems and automate workflows with AI assistance.",
    background: "Professional Full Stack training at Serra Tech, with knowledge of n8n, Google Apps Script, Google Sheets, HTML, CSS, JavaScript, React, Supabase, PostgreSQL and Docker. I also have computer and smartphone maintenance experience and advanced Microsoft Office skills. My undergraduate studies in Systems Analysis and Development are interrupted.",
    languages: "Native Portuguese · Intermediate Spanish · Basic English",
    highlightTitle: "From operations to automation",
    highlightText: "Orders, spreadsheets, routes and management: explore solutions built around real business needs.",
    projectsTitle: "Automation and systems in practice",
    contactTitle: "Let's discuss an opportunity or project",
    contactText: "Available for online interviews and conversations about automation, integrations, implementation and support. Start date and relocation arrangements to be agreed for the opportunity.",
    contactCta: "Get in touch",
    cvLabel: "Download résumé · English (PDF)",
    cvUrl: "/cv/rodrigo-ramos-en.pdf",
    footerText: "Automation, AI-assisted applications and management systems. Open to opportunities and projects.",
    caseHighlight: "Automations connecting orders, spreadsheets and logistics, designed around day-to-day operations.",
    caseResult: "Order entry from customer text, with quantity conversion and spreadsheet registration, reducing manual typing steps.",
    caseRole: "My contribution: process mapping, tool development and system integration. AI-assisted development with validation alongside the operation.",
  },
  "es-ES": {
    title: "Automatización de procesos y aplicaciones con IA",
    subtitle: "Transformo tareas administrativas y operativas en herramientas prácticas con n8n, Google Apps Script, JavaScript y desarrollo asistido por IA.",
    location: "Valencia, España · Entrevistas en línea · Disponibilidad para trasladarme",
    availability: "Busco oportunidades iniciales o júnior en automatización, low-code, integraciones, implantación y soporte técnico. También desarrollo soluciones para empresas.",
    about: "Mi experiencia en administración, finanzas y distribución de frutas y verduras me ayuda a comprender pedidos, facturación, inventario y atención al cliente. Utilizo esta experiencia para desarrollar sistemas de gestión y automatizar procesos con apoyo de IA.",
    background: "Formación profesional Full Stack en Serra Tech y conocimientos de n8n, Google Apps Script, Google Sheets, HTML, CSS, JavaScript, React, Supabase, PostgreSQL y Docker. También tengo experiencia en mantenimiento de ordenadores y móviles y dominio avanzado de Microsoft Office. Mis estudios universitarios de Análisis y Desarrollo de Sistemas están interrumpidos.",
    languages: "Portugués nativo · Español intermedio · Inglés básico",
    highlightTitle: "De la operación a la automatización",
    highlightText: "Pedidos, hojas de cálculo, rutas y gestión: descubre soluciones desarrolladas a partir de necesidades reales de empresas.",
    projectsTitle: "Automatización y sistemas en la práctica",
    contactTitle: "¿Hablamos de una oportunidad o proyecto?",
    contactText: "Disponible para entrevistas en línea y para hablar de automatización, integraciones, implantación y soporte. Incorporación y traslado a acordar según la oportunidad.",
    contactCta: "Contactar",
    cvLabel: "Descargar CV · Español (PDF)",
    cvUrl: "/cv/rodrigo-ramos-es.pdf",
    footerText: "Automatización, aplicaciones con IA y sistemas de gestión. Abierto a oportunidades y proyectos.",
    caseHighlight: "Automatizaciones que conectan pedidos, hojas de cálculo y logística, desarrolladas a partir del trabajo diario de la operación.",
    caseResult: "Registro de pedidos a partir del texto del cliente, con conversión de cantidades y registro en la hoja de cálculo, reduciendo pasos de introducción manual.",
    caseRole: "Mi participación: análisis del proceso, desarrollo de herramientas e integración entre sistemas. Desarrollo asistido por IA con validación junto a la operación.",
  },
};

export function applyCareerCopy(data, language) {
  const copy = careerCopy[language];
  Object.assign(data.home, {
    title: copy.title, subtitle: copy.subtitle, location: copy.location,
    availability: copy.availability, aboutText: copy.about,
    highlightTitle: copy.highlightTitle, highlightText: copy.highlightText,
    projectsTitle: copy.projectsTitle, contactCta: copy.contactCta,
    cvLabel: copy.cvLabel, cvUrl: copy.cvUrl,
    technologiesLine: "n8n • Google Apps Script • Google Sheets • JavaScript • React • Supabase • PostgreSQL • Docker",
  });
  data.aboutPage.paragraphs = [copy.about, copy.background, copy.location, copy.availability, copy.languages];
  Object.assign(data.contactPage, {
    title: copy.contactTitle, description: copy.contactText,
    location: copy.location, languages: copy.languages, cvLabel: copy.cvLabel, cvUrl: copy.cvUrl,
  });
  Object.assign(data.layout, { footerTitle: copy.contactTitle, footerText: copy.footerText });
  const caseData = data.cases.painelIa;
  if (language === "es-ES") {
    data.projectCards.find((card) => card.id === "painel-ia").name = "Soluciones empresariales y automatizaciones";
    caseData.projectName = "Soluciones empresariales y automatizaciones";
  }
  caseData.summary.push(copy.caseRole);
  caseData.highlight.text = copy.caseHighlight;
  caseData.clientCases[3].result = copy.caseResult;
  // Lead with operational automation while preserving every original case.
  data.projectCards.sort((a, b) => Number(b.id === "painel-ia") - Number(a.id === "painel-ia"));
}
