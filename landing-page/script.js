document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     TRANSLATION DICTIONARY & STATE (i18n)
     ========================================================================== */
  const translations = {
    en: {
      "seo-title": "Pomodoro Timer - Boost Your Productivity",
      "seo-desc": "Boost your focus, manage your time, and track your daily progress with the Pomodoro Timer. Modern interface, detailed reports, multi-language support, and LGPD compliance.",
      "nav-features": "Features",
      "nav-tour": "Tour",
      "nav-timer": "Mini Timer",
      "nav-faq": "FAQ",
      "header-cta": "Get Started",
      "hero-badge": "✨ New & Updated",
      "hero-title": "Master your time. <br><span class=\"text-gradient\">Boost your focus.</span>",
      "hero-subtitle": "A modern, beautiful, and highly customizable Pomodoro Timer designed to help you achieve your goals in studying, writing, or coding while keeping your mind healthy.",
      "hero-start-cta": "Start Focusing",
      "hero-learn-more": "Learn More",
      "hero-stat-free": "Free & Ad-Free",
      "hero-stat-offline-val": "Offline",
      "hero-stat-offline": "Works in Browser",
      "hero-stat-languages": "EN, PT, ES Support",
      "floating-focus-title": "Active Focus",
      "floating-focus-time": "25:00 minutes",
      "floating-streak-title": "Daily Streak",
      "floating-streak-text": "5 days in a row! 🔥",
      "features-header-title": "Built for Your Productivity",
      "features-header-desc": "Discover all the advanced tools designed to help you stay on track and optimize your workflow.",
      "feature-1-title": "Premium & Responsive Design",
      "feature-1-text": "A clean, modern, and beautiful layout that adapts seamlessly to desktop, tablet, and mobile screens. Focus without visual clutter.",
      "feature-2-title": "Light & Dark Mode",
      "feature-2-text": "Easily toggle between a vibrant colorful theme matching active intervals (Focus, Break) and an eye-friendly premium dark theme.",
      "feature-3-title": "Multilingual Support (i18n)",
      "feature-3-text": "Automatically detects your browser language, offering full, high-quality localization in English, Portuguese, and Spanish.",
      "feature-4-title": "Progress Reports & Stats",
      "feature-4-text": "Track your focused minutes, daily streaks, accessed days, and completed cycles. Synced via Firebase Cloud for logged-in users.",
      "feature-5-title": "Custom Audio Notifications",
      "feature-5-text": "Select your favorite alert sound (Bell or Digital) to signal the end of blocks, with dedicated volume controls in settings.",
      "feature-6-title": "Customizable Intervals",
      "feature-6-text": "Configure specific lengths for Focus sessions, Short Breaks, and Long Breaks, along with optional automatic cycle starts.",
      "feature-7-title": "Privacy & LGPD Compliance",
      "feature-7-text": "Authenticate safely using Google or Email. Control your data easily: export historical logs to JSON or delete your account permanently.",
      "carousel-header-title": "A Closer Look",
      "carousel-header-desc": "Take a look at the application layouts and see how it fits your productivity routine.",
      "slide-1-title": "Focus Interface",
      "slide-1-text": "The main timer workspace featuring a minimalist, zero-distraction layout.",
      "slide-2-title": "Short Break Mode",
      "slide-2-text": "A soft transition theme helps you relax and disconnect for a few minutes.",
      "slide-3-title": "Long Break Mode",
      "slide-3-text": "After completing four Pomodoro blocks, enjoy a longer break to recharge.",
      "slide-4-title": "Time Configurations",
      "slide-4-text": "Adapt the study and rest periods to suit your personal speed and work style.",
      "slide-5-title": "Activity Reports",
      "slide-5-text": "Beautiful bar charts show historical metrics of daily work and streaks.",
      "slide-6-title": "Languages & Alerts",
      "slide-6-text": "Select different alert sound effects and switch languages with one simple tap.",
      "slide-7-title": "Comfortable Dark Theme",
      "slide-7-text": "A darker theme is perfect for preserving eyes in low-light environments.",
      "slide-8-title": "User Data Controls (LGPD)",
      "slide-8-text": "Full transparency tools allow exporting your data or removing your account.",
      "timer-header-title": "Try it Yourself",
      "timer-header-desc": "Test drive the timer directly on this landing page. Select a cycle mode, tap start, and see how it works!",
      "timer-guide-1-title": "Choose the Mode:",
      "timer-guide-1-text": "Select Focus (25m), Short Break (5m), or Long Break (15m).",
      "timer-guide-2-title": "Start the Time:",
      "timer-guide-2-text": "Control the playback state and pause the clock whenever you need to.",
      "timer-guide-3-title": "Stay Focused:",
      "timer-guide-3-text": "Eliminate external distractions and focus on your active project.",
      "timer-tab-focus": "Focus",
      "timer-tab-short": "Short Break",
      "timer-tab-long": "Long Break",
      "timer-sound-btn": "Test alert chime sound",
      "faq-header-title": "Frequently Asked Questions",
      "faq-header-desc": "Get answers to key questions about the Pomodoro Technique and how the timer works.",
      "faq-1-q": "What is the Pomodoro Technique?",
      "faq-1-a": "The technique involves dividing work into focused blocks of 25 minutes (called \"Pomodoros\"), separated by short breaks (usually 5 minutes). After completing four blocks, you take a longer rest of 15 to 30 minutes.",
      "faq-2-q": "Do I need to pay for stats or reports?",
      "faq-2-a": "No. The app is 100% free and completely free of ads. Progress reports are stored securely in Firebase so that you can access your statistics from any device, simply by signing in with Google or Email.",
      "faq-3-q": "How does the application comply with privacy laws (like LGPD)?",
      "faq-3-a": "We guarantee total privacy and command over your personal records. Under your settings menu, you can request a complete export of your history in JSON format, or request the immediate and permanent deletion of your account and all associated metrics.",
      "faq-4-q": "Will the timer keep working if my screen goes off?",
      "faq-4-a": "The timer utilizes modern web browser APIs. On mobile screens, we recommend keeping the browser open. Alert sounds will trigger at the end of timer cycles, provided audio permissions are active.",
      "cta-title": "Ready to transform your productivity?",
      "cta-desc": "Start focusing right now with our free online web app. No downloads, no complicated setup. Open and start your clock.",
      "cta-btn": "Launch Pomodoro Timer",
      "footer-desc": "Helping you achieve optimal focus and manage your daily goals stress-free.",
      "footer-nav-title": "Navigation",
      "footer-dev-title": "Developer",
      "footer-portfolio": "Portfolio",
      "footer-copy": "&copy; 2026 Pomodoro Timer. Created by Bruno Kappi. All rights reserved.",
      "nav-about": "About",
      "about-title": "About the Developer",
      "about-role": "Fullstack Developer & Systems Analyst",
      "about-location": "Novo Hamburgo, Rio Grande do Sul, Brazil",
      "about-bio": "With a background in both industrial automation and modern web development, Bruno brings a rare blend of technical depth and product vision to everything he builds.",
      "about-quote": "He believes software should be elegant, efficient, and most of all, useful.",
      "about-portfolio": "Portfolio",
      "about-linkedin": "LinkedIn",
      "about-blog": "Blog",
      "alert-focus": "Focus period has finished! Time to rest.",
      "alert-short": "Short break has finished! Back to work.",
      "alert-long": "Long break has finished! Ready to focus."
    },
    pt: {
      "seo-title": "Pomodoro Timer - Aumente sua Produtividade",
      "seo-desc": "Aumente seu foco, gerencie seu tempo e acompanhe seu progresso diário com o Pomodoro Timer. Interface moderna, relatórios detalhados, suporte a múltiplos idiomas e conformidade com LGPD.",
      "nav-features": "Recursos",
      "nav-tour": "Demonstração",
      "nav-timer": "Timer Interativo",
      "nav-faq": "FAQ",
      "header-cta": "Começar Agora",
      "hero-badge": "✨ Novo & Atualizado",
      "hero-title": "Domine seu tempo. <br><span class=\"text-gradient\">Aumente seu foco.</span>",
      "hero-subtitle": "Um Pomodoro Timer moderno, elegante e altamente customizável projetado para ajudar você a atingir seus objetivos de estudo, trabalho e programação, mantendo sua mente saudável.",
      "hero-start-cta": "Começar a Focar",
      "hero-learn-more": "Ver Recursos",
      "hero-stat-free": "Gratuito & Sem Anúncios",
      "hero-stat-offline-val": "Offline",
      "hero-stat-offline": "Funciona no Navegador",
      "hero-stat-languages": "Inglês, Português, Espanhol",
      "floating-focus-title": "Foco Ativo",
      "floating-focus-time": "25:00 minutos",
      "floating-streak-title": "Streak Diário",
      "floating-streak-text": "5 dias seguidos! 🔥",
      "features-header-title": "Construído para sua Produtividade",
      "features-header-desc": "Descubra todos os recursos avançados desenvolvidos para otimizar suas sessões de trabalho e estudos.",
      "feature-1-title": "Design Premium & Responsivo",
      "feature-1-text": "Uma interface limpa, moderna e responsiva que se adapta perfeitamente ao seu computador, tablet ou smartphone. Foque sem distrações.",
      "feature-2-title": "Modo Claro & Escuro",
      "feature-2-text": "Alterne facilmente entre um tema colorido vibrante que muda de acordo com o modo do timer (Foco, Descanso) e um Modo Escuro premium para proteção dos olhos.",
      "feature-3-title": "Suporte Multilíngue (i18n)",
      "feature-3-text": "Detecção automática do idioma do navegador, oferecendo suporte completo a Inglês, Português (Brasil) e Espanhol.",
      "feature-4-title": "Relatórios & Estatísticas",
      "feature-4-text": "Acompanhe seus minutos focados, streak diário de produtividade e número de Pomodoros concluídos. Dados salvos com Firebase para usuários logados.",
      "feature-5-title": "Notificações Sonoras",
      "feature-5-text": "Selecione o som ideal para o término de suas tarefas (Campainha ou Alerta Digital) e gerencie o volume dos áudios diretamente nas configurações.",
      "feature-6-title": "Intervalos Personalizados",
      "feature-6-text": "Defina durações personalizadas para o ciclo Pomodoro, intervalo curto e intervalo longo. Ative ou desative o início automático de novos ciclos.",
      "feature-7-title": "Privacidade & LGPD",
      "feature-7-text": "Autentique-se via Google ou E-mail com segurança. Baixe seus relatórios em formato JSON ou apague permanentemente seus dados a qualquer momento.",
      "carousel-header-title": "Uma Espiada por Dentro",
      "carousel-header-desc": "Veja em detalhes as telas do aplicativo e como ele auxilia na sua jornada de foco.",
      "slide-1-title": "Interface de Foco",
      "slide-1-text": "O temporizador principal com visualização limpa e botão de controle simples.",
      "slide-2-title": "Intervalo Curto",
      "slide-2-text": "O timer muda de cor para sinalizar o tempo de descanso, mantendo você no fluxo correto.",
      "slide-3-title": "Intervalo Longo",
      "slide-3-text": "Momento para relaxar e recarregar as energias após uma série de quatro Pomodoros.",
      "slide-4-title": "Customização de Tempos",
      "slide-4-text": "Personalize os minutos de cada etapa de acordo com sua necessidade e ritmo de trabalho.",
      "slide-5-title": "Estatísticas Integradas",
      "slide-5-text": "Gráficos em barras mostram seu histórico de minutos focados por dia e conquistas.",
      "slide-6-title": "Sons e Idiomas",
      "slide-6-text": "Selecione alertas sonoros e alterne entre múltiplos idiomas em um único clique.",
      "slide-7-title": "Modo Escuro Confortável",
      "slide-7-text": "Interface escura elegante projetada para reduzir o cansaço visual em ambientes de pouca luz.",
      "slide-8-title": "Controle de Dados (LGPD)",
      "slide-8-text": "Exporte seus dados históricos ou apague sua conta com transparência absoluta.",
      "timer-header-title": "Experimente Agora Mesmo",
      "timer-header-desc": "Teste o timer diretamente nesta demonstração interativa. Selecione um modo, inicie a contagem regressiva e sinta como funciona.",
      "timer-guide-1-title": "Escolha o Modo:",
      "timer-guide-1-text": "Selecione Foco (25 min), Descanso Curto (5 min) ou Descanso Longo (15 min).",
      "timer-guide-2-title": "Inicie o Tempo:",
      "timer-guide-2-text": "Controle a reprodução e pause a qualquer momento.",
      "timer-guide-3-title": "Foque:",
      "timer-guide-3-text": "Use esse período para eliminar distrações e manter o ritmo.",
      "timer-tab-focus": "Foco",
      "timer-tab-short": "Intervalo Curto",
      "timer-tab-long": "Intervalo Longo",
      "timer-sound-btn": "Testar som de notificação",
      "faq-header-title": "Perguntas Frequentes",
      "faq-header-desc": "Tire suas dúvidas sobre a Técnica Pomodoro e o funcionamento do aplicativo.",
      "faq-1-q": "O que é a Técnica Pomodoro?",
      "faq-1-a": "A técnica consiste em dividir o trabalho em blocos de foco intenso de 25 minutos (chamados \"Pomodoros\"), separados por breves intervalos de descanso (geralmente 5 minutos). Após completar quatro ciclos de foco, faz-se uma pausa maior de 15 a 30 minutos.",
      "faq-2-q": "Preciso pagar para usar as estatísticas ou relatórios?",
      "faq-2-a": "Não. O aplicativo é 100% gratuito e livre de anúncios. Os relatórios de progresso são salvos em nuvem via Firebase para que você possa acompanhar suas estatísticas de qualquer dispositivo, bastando fazer login com uma conta Google ou E-mail.",
      "faq-3-q": "Como o aplicativo atende à LGPD?",
      "faq-3-a": "Garantimos total privacidade e controle sobre seus dados pessoais. No menu de configurações de privacidade, você pode solicitar a exportação completa de todo o seu histórico em formato JSON ou solicitar a exclusão imediata e permanente de sua conta e de todos os dados do banco de dados.",
      "faq-4-q": "O timer continua funcionando se o celular apagar a tela?",
      "faq-4-a": "O timer baseia-se em APIs Web modernas. Para melhor funcionamento em dispositivos móveis, recomendamos manter o navegador ativo. A notificação sonora de término será emitida se as permissões de som estiverem ativas.",
      "cta-title": "Pronto para transformar sua produtividade?",
      "cta-desc": "Comece a focar agora mesmo com a nossa ferramenta gratuita. Sem downloads, sem instalações complexas. Apenas abra e foque.",
      "cta-btn": "Iniciar Pomodoro Timer",
      "footer-desc": "Ajudando você a alcançar o foco ideal e a gerenciar suas metas sem estresse.",
      "footer-nav-title": "Navegação",
      "footer-dev-title": "Desenvolvedor",
      "footer-portfolio": "Portfólio",
      "footer-copy": "&copy; 2026 Pomodoro Timer. Criado por Bruno Kappi. Todos os direitos reservados.",
      "nav-about": "Sobre",
      "about-title": "Sobre o Desenvolvedor",
      "about-role": "Desenvolvedor Fullstack & Analista de Sistemas",
      "about-location": "Novo Hamburgo, Rio Grande do Sul, Brasil",
      "about-bio": "Com experiência em automação industrial e desenvolvimento web moderno, Bruno traz uma combinação única de profundidade técnica e visão de produto para tudo o que constrói.",
      "about-quote": "Ele acredita que o software deve ser elegante, eficiente e, acima de tudo, útil.",
      "about-portfolio": "Portfólio",
      "about-linkedin": "LinkedIn",
      "about-blog": "Blog",
      "alert-focus": "O tempo de Foco terminou! Hora de descansar.",
      "alert-short": "O descanso curto terminou! De volta ao foco.",
      "alert-long": "O descanso longo terminou! Pronto para focar."
    },
    es: {
      "seo-title": "Pomodoro Timer - Aumente su Productividad",
      "seo-desc": "Aumente su enfoque, gestione su tiempo y realice un seguimiento de su progreso diario con Pomodoro Timer. Interfaz moderna, informes detallados, soporte multilenguaje y cumplimiento de LGPD.",
      "nav-features": "Características",
      "nav-tour": "Demostración",
      "nav-timer": "Temporizador",
      "nav-faq": "FAQ",
      "header-cta": "Empezar Ahora",
      "hero-badge": "✨ Nuevo & Actualizado",
      "hero-title": "Domine su tiempo. <br><span class=\"text-gradient\">Aumente su enfoque.</span>",
      "hero-subtitle": "Un temporizador Pomodoro moderno, elegante y altamente personalizable diseñado para ayudarle a lograr sus metas de estudio, trabajo y programación manteniendo su mente sana.",
      "hero-start-cta": "Empezar a Enfocar",
      "hero-learn-more": "Ver Recursos",
      "hero-stat-free": "Gratuito & Sin Anuncios",
      "hero-stat-offline-val": "Offline",
      "hero-stat-offline": "Funciona en el Navegador",
      "hero-stat-languages": "Inglés, Portugués, Español",
      "floating-focus-title": "Enfoque Activo",
      "floating-focus-time": "25:00 minutos",
      "floating-streak-title": "Racha Diaria",
      "floating-streak-text": "¡5 días seguidos! 🔥",
      "features-header-title": "Creado para su Productividad",
      "features-header-desc": "Descubra todas las herramientas avanzadas diseñadas para optimizar sus sesiones de trabajo y estudio.",
      "feature-1-title": "Diseño Premium & Responsivo",
      "feature-1-text": "Una interfaz limpia, moderna y responsiva que se adapta perfectamente a su ordenador, tableta o smartphone. Enfoque sin distracciones visuales.",
      "feature-2-title": "Modo Claro & Oscuro",
      "feature-2-text": "Cambie fácilmente entre un tema colorido vibrante que varía según el modo (Enfoque, Descanso) y un tema oscuro premium para proteger la vista.",
      "feature-3-title": "Soporte Multilingüe (i18n)",
      "feature-3-text": "Detección automática del idioma del navegador, ofreciendo soporte completo para inglés, portugués (Brasil) y español.",
      "feature-4-title": "Informes & Estadísticas",
      "feature-4-text": "Siga sus minutos enfocados, racha diaria de productividad y ciclos completados. Sincronización en la nube mediante Firebase para usuarios registrados.",
      "feature-5-title": "Alertas de Sonido",
      "feature-5-text": "Seleccione el sonido ideal para el final de sus tareas (Timbre o Alerta Digital) y controle el volumen de los audios directamente en los ajustes.",
      "feature-6-title": "Intervalos Personalizables",
      "feature-6-text": "Defina duraciones a medida para el ciclo Pomodoro, descanso corto y descanso largo. Habilite o deshabilite el inicio automático de ciclos.",
      "feature-7-title": "Privacidad & LGPD",
      "feature-7-text": "Autentíquese mediante Google o Correo de forma segura. Controle sus datos fácilmente: exporte su historial a JSON o elimine su cuenta permanentemente.",
      "carousel-header-title": "Una Mirada al Interior",
      "carousel-header-desc": "Vea detalladamente las pantallas de la aplicación y cómo le ayuda en su rutina diaria de enfoque.",
      "slide-1-title": "Interfaz de Enfoque",
      "slide-1-text": "El temporizador principal con visualización limpia y botón de control sencillo.",
      "slide-2-title": "Descanso Corto",
      "slide-2-text": "El color del temporizador cambia para indicar el descanso corto, manteniéndole en el ritmo correcto.",
      "slide-3-title": "Descanso Largo",
      "slide-3-text": "Momento ideal para relajarse y reponer energías tras una secuencia de cuatro Pomodoros.",
      "slide-4-title": "Configuración de Tiempos",
      "slide-4-text": "Personalice los minutos de cada fase según su necesidad y ritmo de trabajo.",
      "slide-5-title": "Estadísticas Integradas",
      "slide-5-text": "Gráficos de barras que muestran sus minutos de enfoque por día e historial.",
      "slide-6-title": "Alertas y Idiomas",
      "slide-6-text": "Ajuste el volumen del sonido y cambie entre múltiples idiomas con un solo clic.",
      "slide-7-title": "Modo Oscuro Confortable",
      "slide-7-text": "Interfaz oscura elegante diseñada para reducir el cansancio visual en entornos de poca luz.",
      "slide-8-title": "Control de Dados (LGPD)",
      "slide-8-text": "Exporte sus registros históricos o solicite la eliminación completa de su cuenta con total transparencia.",
      "timer-header-title": "Pruébelo Usted Mismo",
      "timer-header-desc": "Pruebe el temporizador directamente en esta demostración interactiva. Seleccione un modo, inicie la cuenta regresiva y sienta cómo funciona.",
      "timer-guide-1-title": "Elija el Modo:",
      "timer-guide-1-text": "Seleccione Enfoque (25 min), Descanso Corto (5 min) o Descanso Largo (15 min).",
      "timer-guide-2-title": "Inicie el Tiempo:",
      "timer-guide-2-text": "Controle el estado del temporizador y frena el reloj cuando lo necesite.",
      "timer-guide-3-title": "Enfoque:",
      "timer-guide-3-text": "Aproveche este tiempo para eliminar distracciones y mantener la concentración.",
      "timer-tab-focus": "Enfoque",
      "timer-tab-short": "Descanso Corto",
      "timer-tab-long": "Descanso Largo",
      "timer-sound-btn": "Probar sonido de notificación",
      "faq-header-title": "Preguntas Frecuentes",
      "faq-header-desc": "Resuelva sus dudas sobre la Técnica Pomodoro y el funcionamiento de la herramienta.",
      "faq-1-q": "¿Qué es la Técnica Pomodoro?",
      "faq-1-a": "La técnica consiste en dividir el trabajo en bloques de enfoque intenso de 25 minutos (llamados \"Pomodoros\"), separados por descansos breves (generalmente 5 minutos). Tras completar cuatro bloques, se realiza una pausa mayor de 15 a 30 minutos.",
      "faq-2-q": "¿Debo pagar para ver las estadísticas o informes?",
      "faq-2-a": "No. La aplicación es 100% gratuita y libre de anuncios. Los informes de progreso se sincronizan en la nube mediante Firebase para que acceda desde cualquier dispositivo al iniciar sesión con Google o Correo.",
      "faq-3-q": "¿Cómo cumple la aplicación con la privacidad (LGPD)?",
      "faq-3-a": "Garantizamos total confidencialidad y control de su información. En el menú de privacidad, puede solicitar la exportación de su historial en formato JSON o solicitar la eliminación total y permanente de su cuenta.",
      "faq-4-q": "¿El temporizador sigue funcionando con la pantalla apagada?",
      "faq-4-a": "El temporizador se basa en tecnologías web estándar. En dispositivos móviles, recomendamos mantener el navegador activo. Las alertas sonoras sonarán si están habilitados los permisos de audio.",
      "cta-title": "¿Listo para mejorar su productividad?",
      "cta-desc": "Empiece a enfocarse ahora mismo con nuestra herramienta web gratuita. Sin descargas ni instalaciones complejas. Abra y comience.",
      "cta-btn": "Iniciar Pomodoro Timer",
      "footer-desc": "Ayudándole a alcanzar el enfoque óptimo y a gestionar sus metas diarias libre de estrés.",
      "footer-nav-title": "Navegación",
      "footer-dev-title": "Desarrollador",
      "footer-portfolio": "Portafolio",
      "footer-copy": "&copy; 2026 Pomodoro Timer. Creado por Bruno Kappi. Todos los derechos reservados.",
      "nav-about": "Sobre",
      "about-title": "Sobre el Desarrollador",
      "about-role": "Desarrollador Fullstack & Analista de Sistemas",
      "about-location": "Novo Hamburgo, Rio Grande do Sul, Brasil",
      "about-bio": "Con experiencia tanto en automatización industrial como en desarrollo web moderno, Bruno aporta una mezcla única de profundidad técnica y visión de producto a todo lo que construye.",
      "about-quote": "Él cree que el software debe ser elegante, eficiente y, sobre todo, útil.",
      "about-portfolio": "Portafolio",
      "about-linkedin": "LinkedIn",
      "about-blog": "Blog",
      "alert-focus": "¡El tiempo de Enfoque ha terminado! Hora de descansar.",
      "alert-short": "¡El descanso corto ha terminado! Regreso al enfoque.",
      "alert-long": "¡El descanso largo ha terminado! Listo para enfocar."
    }
  };

  let currentLang = 'en';

  const updateLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('pomodoro-landing-lang', lang);

    // Update select element if necessary
    const langSelect = document.getElementById('lang-select');
    if (langSelect && langSelect.value !== lang) {
      langSelect.value = lang;
    }

    // Translate all components containing [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      const text = translations[lang][key];
      if (text) {
        if (element.tagName === 'META') {
          element.setAttribute('content', text);
        } else if (key === 'seo-title') {
          document.title = text;
        } else {
          element.innerHTML = text;
        }
      }
    });
  };

  // Initialize Language Auto-Detection
  const initLanguage = () => {
    const savedLang = localStorage.getItem('pomodoro-landing-lang');
    if (savedLang && translations[savedLang]) {
      updateLanguage(savedLang);
    } else {
      // Auto-detect browser language
      const userLang = (navigator.language || navigator.userLanguage).toLowerCase();
      let matchedLang = 'en'; // default

      if (userLang.startsWith('pt')) {
        matchedLang = 'pt';
      } else if (userLang.startsWith('es')) {
        matchedLang = 'es';
      }
      
      updateLanguage(matchedLang);
    }

    // Language Dropdown Event Listener
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        updateLanguage(e.target.value);
      });
    }
  };

  /* ==========================================================================
     LIGHT / DARK THEME TOGGLE
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');

  const setTheme = (theme) => {
    if (theme === 'light') {
      document.body.setAttribute('data-theme', 'light');
    } else {
      document.body.removeAttribute('data-theme');
    }
    localStorage.setItem('pomodoro-landing-theme', theme);
  };

  const initTheme = () => {
    const savedTheme = localStorage.getItem('pomodoro-landing-theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Use system theme preference
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      setTheme(prefersLight ? 'light' : 'dark');
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(nextTheme);
      });
    }
  };

  // Run initial setups
  initLanguage();
  initTheme();

  /* ==========================================================================
     MOBILE NAVIGATION MENU
     ========================================================================== */
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      mobileMenuToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
      });
    });
  }

  /* ==========================================================================
     SCREENSHOT CAROUSEL
     ========================================================================== */
  const track = document.getElementById('carousel-track');
  const slides = Array.from(track ? track.children : []);
  const nextButton = document.getElementById('carousel-next');
  const prevButton = document.getElementById('carousel-prev');
  const dotsContainer = document.getElementById('carousel-indicators');
  const dots = Array.from(dotsContainer ? dotsContainer.children : []);
  
  let currentSlideIndex = 0;
  let carouselInterval;

  const updateSlidePosition = (index) => {
    if (!track) return;
    track.style.transform = `translateX(-${index * 100}%)`;
    
    // Update active class on slides
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update active dot
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
    
    currentSlideIndex = index;
  };

  const startAutoCycle = () => {
    carouselInterval = setInterval(() => {
      let nextIndex = (currentSlideIndex + 1) % slides.length;
      updateSlidePosition(nextIndex);
    }, 5000);
  };

  const resetAutoCycle = () => {
    clearInterval(carouselInterval);
    startAutoCycle();
  };

  if (track && nextButton && prevButton) {
    // Next Button click
    nextButton.addEventListener('click', () => {
      let nextIndex = (currentSlideIndex + 1) % slides.length;
      updateSlidePosition(nextIndex);
      resetAutoCycle();
    });

    // Prev Button click
    prevButton.addEventListener('click', () => {
      let prevIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
      updateSlidePosition(prevIndex);
      resetAutoCycle();
    });

    // Dot indicators click
    dotsContainer.addEventListener('click', (e) => {
      const targetDot = e.target.closest('.dot');
      if (!targetDot) return;
      
      const targetIndex = parseInt(targetDot.getAttribute('data-index'));
      updateSlidePosition(targetIndex);
      resetAutoCycle();
    });

    // Initialize Auto-cycle
    startAutoCycle();
  }

  /* ==========================================================================
     MINI INTERACTIVE TIMER WIDGET
     ========================================================================== */
  const timeDisplay = document.getElementById('time-display');
  const playPauseBtn = document.getElementById('timer-play-pause');
  const resetBtn = document.getElementById('timer-reset');
  const progressFill = document.getElementById('timer-progress-fill');
  const timerTabs = document.querySelectorAll('.timer-tab');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const soundBtn = document.getElementById('btn-play-sound');

  let timerInterval = null;
  let timerActive = false;
  let duration = 1500; // default 25 min (1500 seconds)
  let timeLeft = duration;
  let currentMode = 'focus'; // 'focus', 'short', 'long'

  // Ring properties: r=96 => Circumference = 2 * PI * r = 603.18
  const ringCircumference = 603.18;

  if (progressFill) {
    progressFill.style.strokeDasharray = ringCircumference;
    progressFill.style.strokeDashoffset = 0;
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const updateDisplay = () => {
    if (timeDisplay) {
      timeDisplay.textContent = formatTime(timeLeft);
    }
    
    if (progressFill) {
      const percentageCompleted = (duration - timeLeft) / duration;
      const offset = ringCircumference * percentageCompleted;
      progressFill.style.strokeDashoffset = offset;
    }
  };

  const setTimerMode = (mode, seconds) => {
    pauseTimer();
    currentMode = mode;
    duration = seconds;
    timeLeft = seconds;
    
    // Update theme colors for active state
    if (progressFill) {
      if (mode === 'focus') {
        progressFill.style.stroke = '#db524d'; // Tomato Red
      } else if (mode === 'short') {
        progressFill.style.stroke = '#2ec4b6'; // Teal
      } else if (mode === 'long') {
        progressFill.style.stroke = '#3a86c8'; // Accent Blue
      }
    }
    
    updateDisplay();
  };

  const playChime = () => {
    // Web Audio API custom bell chime synthesizer
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      
      // Chime frequency components (metallic bell structure)
      const frequencies = [523.25, 783.99, 1046.50, 1318.51]; // C5, G5, C6, E6
      const now = ctx.currentTime;
      
      frequencies.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = index === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        
        // Custom envelope
        gainNode.gain.setValueAtTime(index === 0 ? 0.4 : 0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start(now);
        osc.stop(now + 2.0);
      });
    } catch (e) {
      console.warn("AudioContext blocked: ", e);
    }
  };

  const tick = () => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      playChime();
      pauseTimer();
      
      // Alert with localized message
      const alertMsg = translations[currentLang][`alert-${currentMode}`];
      alert(alertMsg);

      // Reset timer
      timeLeft = duration;
      updateDisplay();
    }
  };

  const startTimer = () => {
    if (timerInterval) return;
    
    timerActive = true;
    if (playIcon && pauseIcon) {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
    }
    
    timerInterval = setInterval(tick, 1000);
  };

  const pauseTimer = () => {
    timerActive = false;
    if (playIcon && pauseIcon) {
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
    }
    
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  };

  if (playPauseBtn && resetBtn) {
    // Play/Pause Button
    playPauseBtn.addEventListener('click', () => {
      if (timerActive) {
        pauseTimer();
      } else {
        startTimer();
      }
    });

    // Reset Button
    resetBtn.addEventListener('click', () => {
      pauseTimer();
      timeLeft = duration;
      updateDisplay();
    });

    // Tab Switches
    timerTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        timerTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const seconds = parseInt(tab.getAttribute('data-time'));
        const mode = tab.getAttribute('data-mode');
        setTimerMode(mode, seconds);
      });
    });

    // Test Sound Chime Button
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        playChime();
      });
    }

    // Initialize display
    updateDisplay();
  }

  /* ==========================================================================
     FAQ INTERACTIVE ACCORDION
     ========================================================================== */
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const faqAnswer = question.nextElementSibling;
      const isActive = faqItem.classList.contains('active');

      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Toggle clicked item
      if (!isActive) {
        faqItem.classList.add('active');
        faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     INTERSECTION OBSERVER SCROLL REVEALS
     ========================================================================== */
  const revealElements = [
    ...document.querySelectorAll('.feature-card'),
    ...document.querySelectorAll('.carousel-container'),
    ...document.querySelectorAll('.mini-timer-container'),
    ...document.querySelectorAll('.faq-item'),
    ...document.querySelectorAll('.about-card'),
    ...document.querySelectorAll('.cta-banner')
  ];

  // Apply hidden states initial styles programmatically to avoid layout shifting if JS is disabled
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)';
  });

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });
});
