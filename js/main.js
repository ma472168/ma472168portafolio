const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = (() => { try { return sessionStorage.getItem('seen'); } catch (e) { return null; } })();
const LAST_UPDATED = '2026-12-25';

const CV_FILES = {
  es: 'assets/CV_Cesar_Martinez_Andrade_ES.pdf',
  en: 'assets/CV_Cesar_Martinez_Andrade_EN.pdf'
}

const translations = {
  es: {
    pageTitleIndex: 'César Martínez Andrade',
    pageTitleProjects: 'Proyectos | César Martínez Andrade',
    pageTitleCV: 'CV | César Martínez Andrade',
    pageTitleCertificates: 'Certificados | César Martínez Andrade',
    pageTitleContact: 'Contacto | César Martínez Andrade',
    home: 'Inicio', projects: 'Proyectos', certificates: 'Certificados', contact: 'Contacto',
    darkTheme: 'Cambiar a tema oscuro', lightTheme: 'Cambiar a tema claro',
    switchToEnglish: 'Cambiar página a inglés', switchToSpanish: 'Cambiar página a español',
    viewCV: 'Ver CV', portfolioHero: 'Egresado de la licenciatura en Ciencias Computacionales. Construyo sitios web, redes y automatizaciones.',
    statement1: 'Estudié en la UAEH con promedio de 9.2 y me especialicé en redes de computadoras.',
    highlight1: 'me especialicé en redes de computadoras.',
    statement2: 'Fui egresado del bachiller como técnico en programación en Julio de 2021.',
    highlight2: 'técnico en programación',
    statement3: 'Mi ultimo proyecto fue una página web dinamica para un portafolio de Artes Visuales.',
    highlight3: 'página web dinamica',
    footerLocation: 'Mineral de la Reforma, Hidalgo.',
    projectPortfolio: 'Sitio web de portafolio', projectPortfolioMeta: 'Instituto de Artes, UAEH',
    projectSales: 'Dashboard de ventas online', projectSalesMeta: 'Proyecto web',
    projectTransport: 'Mineral de la Reforma y Pachuca', published: 'Publicado', developing: 'En desarrollo',
    portfolioDesc: 'Sitio web desarrollado y desplegado con Vercel, Supabase y GitHub.',
    salesDesc: 'Plataforma en línea para la administración de ventas.',
    routesDesc: 'Mapa digital con las rutas de transporte público de ambos municipios.',
    githubDesc: 'Archivos README que se actualizan solos mediante GitHub Actions y consumo de APIs.',
    sieDesc: 'Proyecto en Django con servidor Ubuntu y base de datos SQL Server para almacenar la información de los profesores.',
    visitSite: 'Visitar sitio', viewProgress: 'Ver avance', viewRepository: 'Ver repositorio', viewDetails: 'Ver detalles',
    automation: 'Automatización', githubAPIs: 'GitHub Actions y APIs', professionalInternship: 'Prácticas profesionales',
    curriculum: 'Currículum', viewCurriculum: 'Ver currículum', downloadPDF: 'Descargar PDF',
    education: 'Formación', experience: 'Experiencia', certifications: 'Certificaciones', skills: 'Habilidades',
    degree: 'Licenciatura en Ciencias Computacionales', degreeDate: 'UAEH, egreso en junio de 2026. Promedio 9.2 de 10.',
    elective: 'Área optativa: Redes de Computadoras.', highSchool: 'Bachillerato Tecnológico, Técnico en Programación', highSchoolDate: 'CECyTEH, egreso en julio de 2021.',
    internship: 'Prácticas profesionales, ICBI, UAEH', internshipDate: 'Enero a mayo de 2026',
    internshipItem1: 'Realicé las prácticas en el Área de Dirección y Planeación y en la Subdirección Académica.',
    internshipItem2: 'Desarrollé un proyecto en Django, con servidor y base de datos, para almacenar información de los profesores.',
    competitive: 'Problem setter y tester, Club de Programación Competitiva, UAEH',
    competitiveDesc: 'Creo problemas de programación, los pruebo y los verifico para el club.',
    aiEducationCongress: '1er Congreso: La inteligencia artificial en el contexto de la educación superior',
    aiEducationCongressDesc: 'Reconocimiento de asistencia al congreso, 21 de agosto de 2025.',
    cableInstaller: 'Técnico instalador de cableado estructurado',
    cableInstallerDesc: 'Curso de 60 horas de instalación de cableado estructurado.',
    ciscoDesc: 'Redes empresariales, seguridad y automatización.', englishB1: 'Examen con fines de titulación, Centro de Lenguas UAEH.',
    technical: 'Técnicas', languages: 'Idiomas', languagesDesc: 'Español (nativo) e inglés (B1).',
    openCertificate: 'Abrir certificado', englishExam: 'Examen con fines de titulación.',
    emails: 'Correos', connect: 'Conectemos profesionalmente', projectCode: 'Mira mis proyectos y código',
    follow: 'Sígueme en Instagram', location: 'Ubicación',
    reformLocation: 'Mineral de la Reforma', mexico: 'Hidalgo, México',
    cyberDesc: 'Amenazas, vulnerabilidades, detección y defensa.',
    linuxDesc: 'Línea de comandos, archivos, permisos y scripts básicos.',
    withNDG: 'En colaboración con NDG',
    viewBadge: 'Ver insignia',
    englishTitle: 'Inglés B1 (467 puntos)',
    technicalList: 'Python, C++, Django, MySQL, SQL Server, Firebase, Supabase, Vercel, GitHub, GitHub Actions, Cisco Packet Tracer, servidores Ubuntu, línea de comandos Linux, Arduino, Photoshop y paquetería Office.',
    lastUpdated: 'Última actualización: ' 

  },
  en: {
    pageTitleIndex: 'César Martínez Andrade',
    pageTitleProjects: 'Projects | César Martínez Andrade',
    pageTitleCV: 'CV | César Martínez Andrade',
    pageTitleCertificates: 'Certificates | César Martínez Andrade',
    pageTitleContact: 'Contact | César Martínez Andrade',
    home: 'Home', projects: 'Projects', certificates: 'Certificates', contact: 'Contact',
    darkTheme: 'Switch to dark theme', lightTheme: 'Switch to light theme',
    switchToEnglish: 'Switch page to English', switchToSpanish: 'Switch page to Spanish',
    viewCV: 'View CV', portfolioHero: 'Computational Sciences graduate. I build websites, networks, and automation.',
    statement1: 'I studied at UAEH with a 9.2 GPA and specialized in computer networks.',
    highlight1: 'specialized in computer networks.',
    statement2: 'I graduated from high school as a programming technician in July 2021.',
    highlight2: 'programming technician',
    statement3: 'My latest project was a dynamic website for a Visual Arts portfolio.',
    highlight3: 'dynamic website',
    footerLocation: 'Mineral de la Reforma, Hidalgo.',
    projectPortfolio: 'Portfolio website', projectPortfolioMeta: 'Institute of Arts, UAEH',
    projectSales: 'Online sales dashboard', projectSalesMeta: 'Web project',
    projectTransport: 'Mineral de la Reforma and Pachuca', published: 'Published', developing: 'In development',
    portfolioDesc: 'Website developed and deployed with Vercel, Supabase, and GitHub.',
    salesDesc: 'Online platform for sales administration.',
    routesDesc: 'Digital map of public transportation routes in both municipalities.',
    githubDesc: 'README files that update automatically through GitHub Actions and API consumption.',
    sieDesc: 'Django project with an Ubuntu server and SQL Server database for storing faculty information.',
    visitSite: 'Visit website', viewProgress: 'View progress', viewRepository: 'View repository', viewDetails: 'View details',
    automation: 'Automation', githubAPIs: 'GitHub Actions and APIs', professionalInternship: 'Professional internship',
    curriculum: 'Résumé', viewCurriculum: 'View résumé', downloadPDF: 'Download PDF',
    education: 'Education', experience: 'Experience', certifications: 'Certifications', skills: 'Skills',
    degree: 'Bachelor’s Degree in Computational Sciences', degreeDate: 'UAEH, graduated June 2026. GPA 9.2/10.',
    elective: 'Optional area: Computer Networks.', highSchool: 'Technological High School, Programming Technician', highSchoolDate: 'CECyTEH, graduated July 2021.',
    internship: 'Professional internship, ICBI, UAEH', internshipDate: 'January to May 2026',
    internshipItem1: 'I completed my internship in the Directorate and Planning Office and the Academic Subdirectorate.',
    internshipItem2: 'I developed a Django project with a server and database to store faculty information.',
    competitive: 'Problem setter and tester, UAEH Competitive Programming Club',
    competitiveDesc: 'I create programming problems and test and verify them for the club.',
    aiEducationCongress: '1st Congress: Artificial Intelligence in the Context of Higher Education',
    aiEducationCongressDesc: 'Certificate of attendance at the congress, on August 21, 2025.',
    cableInstaller: 'Structured Cabling Installation Technician',
    cableInstallerDesc: 'A 60-hour course in structured cabling installation.',
    ciscoDesc: 'Enterprise networking, security, and automation.', englishB1: 'Degree qualification exam, UAEH Language Center.',
    technical: 'Technical', languages: 'Languages', languagesDesc: 'Spanish (native) and English (B1).',
    openCertificate: 'Open certificate', englishExam: 'Degree qualification exam.',
    emails: 'Emails', connect: 'Let’s connect professionally', projectCode: 'Explore my projects and code',
    follow: 'Follow me on Instagram', location: 'Location',
    reformLocation: 'Mineral de la Reforma', mexico: 'Hidalgo, Mexico',
    cyberDesc: 'Threats, vulnerabilities, detection, and defense.',
    linuxDesc: 'Command line, files, permissions, and basic scripting.',
    withNDG: 'In collaboration with NDG',
    viewBadge: 'View badge',
    englishTitle: 'English B1 (score: 467)',
    technicalList: 'Python, C++, Django, MySQL, SQL Server, Firebase, Supabase, Vercel, GitHub, GitHub Actions, Cisco Packet Tracer, Ubuntu servers, Linux command line, Arduino, Photoshop, and Microsoft Office.',
    lastUpdated: 'Last updated: '
  }
};

let language = (() => { try { return localStorage.getItem('language') === 'en' ? 'en' : 'es'; } catch (e) { return 'es'; } })();
const setLanguageText = (lang) => {
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-highlight]').forEach(el => {
    const key = el.dataset.i18nHighlight;
    if (dict[key] !== undefined) el.dataset.highlight = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.dataset.i18nAria;
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });
    document.querySelectorAll('[data-cv]').forEach(a => a.setAttribute('href', CV_FILES[lang]));
  const footer = document.querySelector('footer');
  if (footer) {
    let updated = footer.querySelector('.updated');
    if (!updated) { updated = document.createElement('span'); updated.className = 'updated'; footer.append(updated); }
    const date = new Date(LAST_UPDATED + 'T12:00:00');
    const formatted = date.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
    updated.textContent = dict.lastUpdated + ' ' + formatted;
  }
  const titleKey = document.body.dataset.pageTitle;
  if (titleKey && dict[titleKey]) document.title = dict[titleKey];
};

setLanguageText(language);

const languageToggle = document.querySelector('.lang-toggle');
if (languageToggle) {
  const updateLanguageButton = () => {
    const dict = translations[language];
    languageToggle.setAttribute('aria-label', language === 'en' ? dict.switchToSpanish : dict.switchToEnglish);
    languageToggle.setAttribute('title', language === 'en' ? dict.switchToSpanish : dict.switchToEnglish);
    languageToggle.querySelectorAll('[data-language]').forEach(part => {
      part.dataset.langActive = String(part.dataset.language === language);
    });
  };
  updateLanguageButton();
  languageToggle.addEventListener('click', () => {
    language = language === 'es' ? 'en' : 'es';
    try { localStorage.setItem('language', language); } catch (e) {}
    setLanguageText(language);
    updateLanguageButton();
    window.location.reload();
  });
}

const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const getTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const updateThemeButton = () => {
    const isDark = getTheme() === 'dark';
    const dict = translations[language];
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? dict.lightTheme : dict.darkTheme);
  };

  updateThemeButton();
  themeToggle.addEventListener('click', () => {
    const theme = getTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    updateThemeButton();
    try { localStorage.setItem('theme', theme); } catch (e) { console.warn('No se pudo guardar la preferencia de tema.', e); }
  });
}

// Divide los titulares en letras para animarlos
document.querySelectorAll('[data-split]').forEach(el => {
  const text = el.textContent.trim();
  const highlight = el.dataset.highlight;
  const highlightStart = highlight ? text.indexOf(highlight) : -1;
  const highlightEnd = highlightStart + (highlight ? highlight.length : 0);
  el.setAttribute('aria-label', text);
  el.textContent = '';
  let i = 0;
  let offset = 0;
  let highlightOrder = 0;
  text.split(' ').forEach((word, wi, all) => {
    const wordStart = text.indexOf(word, offset);
    const wordEnd = wordStart + word.length;
    const w = document.createElement('span');
    w.className = 'w';
    if (highlightStart >= 0 && wordStart >= highlightStart && wordEnd <= highlightEnd) {
      w.classList.add('highlight-word');
      w.style.setProperty('--highlight-delay', `${highlightOrder++ * 100}ms`);
      if (wordEnd === highlightEnd) w.classList.add('highlight-word-last');
    }
    w.setAttribute('aria-hidden', 'true');
    [...word].forEach(ch => {
      const c = document.createElement('span');
      c.className = 'c';
      c.textContent = ch;
      c.style.transitionDelay = `${i++ * 40}ms`;
      w.append(c);
    });
    el.append(w);
    if (wi < all.length - 1) el.append(' ');
    offset = wordEnd + 1;
  });
  if (i > 0) el.style.setProperty('--split-duration', `${(i - 1) * 40 + 1200}ms`);
});

// Activa las animaciones cuando cada elemento entra en pantalla
const observe = () => {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('[data-split]:not(.lt), .row, .cv-block, .fade').forEach(el => io.observe(el));
};

// Pantalla de carga (solo la primera vez por sesión)
const loader = document.querySelector('.loader');
const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

ready.then(() => {
  if (!loader || seen || reduce) { if (loader) loader.remove(); observe(); return; }
  const root = document.documentElement;
  const title = loader.querySelector('.lt');
  const count = loader.querySelector('.count');
  const bar = loader.querySelector('.bar');
  root.classList.add('loading');
  requestAnimationFrame(() => title.classList.add('in'));

  const dur = 2000, t0 = performance.now();
  const tick = now => {
    const p = Math.min((now - t0) / dur, 1);
    const v = 1 - Math.pow(1 - p, 3);
    count.textContent = String(Math.round(v * 100)).padStart(3, '0');
    bar.style.transform = `scaleX(${v})`;
    if (p < 1) return requestAnimationFrame(tick);
    setTimeout(() => {
      loader.classList.add('done');
      setTimeout(observe, 500);
      setTimeout(() => { loader.remove(); root.classList.remove('loading'); }, 1200);
      try { sessionStorage.setItem('seen', '1'); } catch (e) {}
    }, 300);
  };
  requestAnimationFrame(tick);
});
