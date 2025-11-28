import { Translation, LanguageCode } from './types';

export const translations: Record<LanguageCode, Translation> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      features: 'المميزات',
      ai_tools: 'أدوات الذكاء',
      about: 'لماذا ماكسي؟',
      start_free: 'ابدأ مجاناً',
      contact: 'اتصل بنا'
    },
    hero: {
      secure_badge: 'موقعك آمن 100% • منصتنا مستضافة على WordPress',
      title_prefix: 'منصة',
      title_highlight: 'ووردبرس',
      title_suffix: 'خارقة الذكاء.',
      description: 'MaxiPres توفر لك أماناً مطلقاً، سرعة استضافة سحابية، وملكية كاملة لبياناتك. ابدأ موقعك الآمن اليوم.',
      cta_primary: 'جرب الذكاء الآن',
      cta_secondary: 'شاهد العرض',
      stats: { speed: 'سرعة', readiness: 'جاهزية', intelligence: 'ذكاء', ownership: 'أمان' }
    },
    offer: { text: 'احصل على خصم 50% على جميع باقات الووردبرس السنوية', label: 'عرض خاص!' },
    templates: {
      title_small: 'مكتبة التصاميم',
      title_large: 'قوالب ووردبرس جاهزة للانطلاق',
      cats: { ecommerce: 'متجر إلكتروني', business: 'شركة ناشئة', blog: 'مدونة شخصية', portfolio: 'محفظة أعمال' },
      preview_btn: 'معاينة القالب'
    },
    tech_stack_title: 'مبني بأحدث التقنيات واللغات البرمجية',
    why: {
      title_small: 'لماذا MaxiPres؟',
      title_large: 'منصة مصممة لتحقيق النمو',
      subtitle: 'نسينا الطرق التقليدية. MaxiPres تقدم لك تجربة ووردبرس متكاملة العناصر لضمان نجاح مشروعك الرقمي.',
      speed_title: 'سرعة لا تضاهى',
      speed_desc: 'استضافة سحابية محسنة خصيصاً للووردبرس. تقنيات Caching متقدمة وشبكة CDN عالمية.',
      readiness_title: 'الجاهزية الفورية',
      readiness_desc: 'لا داعي للبدء من الصفر. اختر من بين مئات القوالب الجاهزة وانطلق في دقائق.',
      readiness_btn: 'تصفح القوالب',
      intelligence_title: 'الذكاء',
      intelligence_desc: 'أدوات AI مدمجة لكتابة المحتوى وتحليل الـ SEO.',
      ownership_title: 'الملكية',
      ownership_desc: 'أنت تملك الكود، البيانات، والدومين 100%. لا قيود.'
    },
    pricing: {
      title: 'باقات تناسب طموحك',
      subtitle: 'كل ما تحتاجه للبدء والنمو في مكان واحد',
      plans: {
        starter: { name: 'بداية', features: ['موقع ووردبرس واحد', '5GB تخزين SSD', 'شهادة SSL مجانية', 'قوالب أساسية'] },
        pro: { name: 'احترافي', features: ['3 مواقع ووردبرس', '20GB تخزين NVMe', 'نطاق مجاني', 'أدوات الذكاء الاصطناعي', 'دعم فني 24/7'] },
        business: { name: 'أعمال', features: ['مواقع غير محدودة', '100GB تخزين سحابي', 'سيرفر خاص (VPS)', 'مدير حساب خاص', 'نسخ احتياطي كل ساعة'] }
      },
      subscribe_btn: 'اشترك الآن',
      per_month: '/شهر',
      bestseller: 'الأكثر مبيعاً'
    },
    about: {
      title: 'قصتنا في MaxiPres',
      desc: 'في عالم رقمي متسارع، تأسست MaxiPres برؤية واضحة: إعادة تعريف كيفية بناء وإدارة مواقع ووردبرس عبر دمج الذكاء الاصطناعي.',
      mission_title: 'مهمتنا',
      mission_desc: 'تمكين رواد الأعمال والمبدعين من امتلاك أصولهم الرقمية بالكامل.',
      values_title: 'مبادئنا',
      values_desc: 'نؤمن بالملكية المطلقة للعميل، والشفافية التامة في التسعير، والأمان.',
      community_title: 'مجتمعنا',
      community_desc: 'شريك تقني لأكثر من 10,000 موقع يثقون في بنيتنا التحتية يومياً.'
    },
    contact: {
      title: 'فريقنا بانتظارك',
      subtitle: 'هل لديك استفسار عن الباقات أو تحتاج لحل مخصص لشركتك؟',
      sales: 'المبيعات',
      support: 'الدعم الفني',
      form: { fname: 'الاسم الأول', lname: 'اسم العائلة', email: 'البريد الإلكتروني', message: 'كيف يمكننا مساعدتك؟', submit: 'إرسال الطلب' }
    },
    footer: {
      desc: 'منصة الجيل القادم لاستضافة وإنشاء مواقع ووردبرس. نجمع بين السرعة، الأمان، والذكاء الاصطناعي.',
      product: 'المنتج',
      company: 'الشركة',
      rights: 'جميع الحقوق محفوظة'
    }
  },
  en: {
    nav: {
      home: 'Home',
      features: 'Features',
      ai_tools: 'AI Tools',
      about: 'Why Maxi?',
      start_free: 'Start Free',
      contact: 'Contact Us'
    },
    hero: {
      secure_badge: '100% Secure • Hosted on WordPress Platform',
      title_prefix: 'Super Intelligent',
      title_highlight: 'WordPress',
      title_suffix: 'Platform.',
      description: 'MaxiPres offers absolute security, cloud hosting speed, and full data ownership. Start your secure site today.',
      cta_primary: 'Try AI Now',
      cta_secondary: 'Watch Video',
      stats: { speed: 'Speed', readiness: 'Ready', intelligence: 'Smart', ownership: 'Secure' }
    },
    offer: { text: 'Get 50% OFF on all annual WordPress plans', label: 'Special Offer!' },
    templates: {
      title_small: 'Design Library',
      title_large: 'Ready-to-Launch WordPress Templates',
      cats: { ecommerce: 'E-Commerce', business: 'Business', blog: 'Personal Blog', portfolio: 'Portfolio' },
      preview_btn: 'Preview Template'
    },
    tech_stack_title: 'Built with the latest technologies',
    why: {
      title_small: 'Why MaxiPres?',
      title_large: 'Platform Designed for Growth',
      subtitle: 'Forget traditional ways. MaxiPres offers a fully integrated WordPress experience to ensure your digital success.',
      speed_title: 'Unmatched Speed',
      speed_desc: 'Cloud hosting optimized for WordPress. Advanced caching and global CDN.',
      readiness_title: 'Instant Readiness',
      readiness_desc: 'No need to start from scratch. Choose from hundreds of ready templates and launch in minutes.',
      readiness_btn: 'Browse Templates',
      intelligence_title: 'Intelligence',
      intelligence_desc: 'Built-in AI tools for content writing and SEO analysis.',
      ownership_title: 'Ownership',
      ownership_desc: 'You own the code, data, and domain 100%. No vendor lock-in.'
    },
    pricing: {
      title: 'Plans that fit your ambition',
      subtitle: 'Everything you need to start and grow in one place',
      plans: {
        starter: { name: 'Starter', features: ['1 WordPress Site', '5GB SSD Storage', 'Free SSL', 'Basic Templates'] },
        pro: { name: 'Professional', features: ['3 WordPress Sites', '20GB NVMe Storage', 'Free Domain', 'AI Tools', '24/7 Support'] },
        business: { name: 'Business', features: ['Unlimited Sites', '100GB Cloud Storage', 'Private VPS', 'Account Manager', 'Hourly Backups'] }
      },
      subscribe_btn: 'Subscribe Now',
      per_month: '/mo',
      bestseller: 'Best Seller'
    },
    about: {
      title: 'Our Story at MaxiPres',
      desc: 'In a fast-paced digital world, MaxiPres was founded with a clear vision: Redefining how WordPress sites are built and managed by integrating AI.',
      mission_title: 'Our Mission',
      mission_desc: 'Empowering entrepreneurs and creators to fully own their digital assets.',
      values_title: 'Our Values',
      values_desc: 'We believe in absolute client ownership, pricing transparency, and security.',
      community_title: 'Our Community',
      community_desc: 'Technical partner for over 10,000 sites trusting our infrastructure daily.'
    },
    contact: {
      title: 'Our Team Awaits',
      subtitle: 'Have a question about plans or need a custom solution?',
      sales: 'Sales',
      support: 'Support',
      form: { fname: 'First Name', lname: 'Last Name', email: 'Email', message: 'How can we help?', submit: 'Send Request' }
    },
    footer: {
      desc: 'Next-gen platform for hosting and building WordPress sites. Combining speed, security, and AI.',
      product: 'Product',
      company: 'Company',
      rights: 'All rights reserved'
    }
  },
  fr: {
    nav: { home: 'Accueil', features: 'Fonctionnalités', ai_tools: 'Outils IA', about: 'Pourquoi Maxi?', start_free: 'Commencer', contact: 'Contact' },
    hero: { secure_badge: '100% Sécurisé • Hébergé sur WordPress', title_prefix: 'Plateforme', title_highlight: 'WordPress', title_suffix: 'Intelligente.', description: 'MaxiPres offre une sécurité absolue, une vitesse cloud et la propriété totale des données.', cta_primary: 'Essayer l\'IA', cta_secondary: 'Voir Vidéo', stats: { speed: 'Vitesse', readiness: 'Prêt', intelligence: 'Intell.', ownership: 'Sécurisé' } },
    offer: { text: 'Obtenez 50% de réduction sur les plans annuels', label: 'Offre Spéciale!' },
    templates: { title_small: 'Bibliothèque', title_large: 'Modèles WordPress Prêts', cats: { ecommerce: 'E-Commerce', business: 'Entreprise', blog: 'Blog', portfolio: 'Portfolio' }, preview_btn: 'Aperçu' },
    tech_stack_title: 'Construit avec les dernières technologies',
    why: { title_small: 'Pourquoi MaxiPres?', title_large: 'Conçu pour la Croissance', subtitle: 'MaxiPres offre une expérience WordPress entièrement intégrée.', speed_title: 'Vitesse Inégalée', speed_desc: 'Hébergement cloud optimisé pour WordPress.', readiness_title: 'Disponibilité Immédiate', readiness_desc: 'Lancez en quelques minutes avec des modèles prêts.', readiness_btn: 'Voir Modèles', intelligence_title: 'Intelligence', intelligence_desc: 'Outils IA intégrés pour le contenu et le SEO.', ownership_title: 'Propriété', ownership_desc: 'Vous possédez le code et les données à 100%.' },
    pricing: { title: 'Plans adaptés', subtitle: 'Tout ce dont vous avez besoin', plans: { starter: { name: 'Débutant', features: ['1 Site WP', '5GB SSD', 'SSL Gratuit', 'Modèles de base'] }, pro: { name: 'Professionnel', features: ['3 Sites WP', '20GB NVMe', 'Domaine Gratuit', 'Outils IA', 'Support 24/7'] }, business: { name: 'Entreprise', features: ['Sites Illimités', '100GB Cloud', 'VPS Privé', 'Gestionnaire', 'Sauvegardes'] } }, subscribe_btn: 'S\'abonner', per_month: '/mois', bestseller: 'Meilleur Choix' },
    about: { title: 'Notre Histoire', desc: 'Redéfinir la création de sites WordPress avec l\'IA.', mission_title: 'Mission', mission_desc: 'Autonomiser les entrepreneurs.', values_title: 'Valeurs', values_desc: 'Propriété, transparence et sécurité.', community_title: 'Communauté', community_desc: 'Partenaire de 10 000 sites.' },
    contact: { title: 'Contactez-nous', subtitle: 'Une question sur les plans ?', sales: 'Ventes', support: 'Support', form: { fname: 'Prénom', lname: 'Nom', email: 'Email', message: 'Message', submit: 'Envoyer' } },
    footer: { desc: 'Plateforme nouvelle génération pour WordPress.', product: 'Produit', company: 'Entreprise', rights: 'Tous droits réservés' }
  },
  es: {
    nav: { home: 'Inicio', features: 'Características', ai_tools: 'Herramientas IA', about: '¿Por qué Maxi?', start_free: 'Empezar', contact: 'Contacto' },
    hero: { secure_badge: '100% Seguro • Alojado en WordPress', title_prefix: 'Plataforma', title_highlight: 'WordPress', title_suffix: 'Inteligente.', description: 'MaxiPres ofrece seguridad absoluta, velocidad en la nube y propiedad total de datos.', cta_primary: 'Probar IA', cta_secondary: 'Ver Video', stats: { speed: 'Velocidad', readiness: 'Listo', intelligence: 'Intel.', ownership: 'Seguro' } },
    offer: { text: 'Obtén 50% de descuento en planes anuales', label: '¡Oferta Especial!' },
    templates: { title_small: 'Biblioteca', title_large: 'Plantillas WordPress Listas', cats: { ecommerce: 'Comercio', business: 'Negocio', blog: 'Blog', portfolio: 'Portafolio' }, preview_btn: 'Vista Previa' },
    tech_stack_title: 'Construido con las últimas tecnologías',
    why: { title_small: '¿Por qué MaxiPres?', title_large: 'Diseñado para Crecer', subtitle: 'Experiencia WordPress totalmente integrada.', speed_title: 'Velocidad Inigualable', speed_desc: 'Hosting optimizado para WordPress.', readiness_title: 'Disponibilidad Inmediata', readiness_desc: 'Lanza en minutos con plantillas listas.', readiness_btn: 'Ver Plantillas', intelligence_title: 'Inteligencia', intelligence_desc: 'Herramientas de IA integradas.', ownership_title: 'Propiedad', ownership_desc: 'Eres dueño del código y datos al 100%.' },
    pricing: { title: 'Planes a tu medida', subtitle: 'Todo lo que necesitas', plans: { starter: { name: 'Básico', features: ['1 Sitio WP', '5GB SSD', 'SSL Gratis', 'Plantillas Básicas'] }, pro: { name: 'Profesional', features: ['3 Sitios WP', '20GB NVMe', 'Dominio Gratis', 'Herramientas IA', 'Soporte 24/7'] }, business: { name: 'Empresarial', features: ['Sitios Ilimitados', '100GB Cloud', 'VPS Privado', 'Gerente', 'Respaldos'] } }, subscribe_btn: 'Suscribirse', per_month: '/mes', bestseller: 'Más Vendido' },
    about: { title: 'Nuestra Historia', desc: 'Redefiniendo WordPress con IA.', mission_title: 'Misión', mission_desc: 'Empoderar emprendedores.', values_title: 'Valores', values_desc: 'Propiedad y seguridad.', community_title: 'Comunidad', community_desc: 'Socio de 10,000 sitios.' },
    contact: { title: 'Contáctanos', subtitle: '¿Preguntas?', sales: 'Ventas', support: 'Soporte', form: { fname: 'Nombre', lname: 'Apellido', email: 'Email', message: 'Mensaje', submit: 'Enviar' } },
    footer: { desc: 'Plataforma de próxima generación para WordPress.', product: 'Producto', company: 'Compañía', rights: 'Todos los derechos reservados' }
  },
  pt: {
    nav: { home: 'Início', features: 'Recursos', ai_tools: 'Ferramentas IA', about: 'Por que Maxi?', start_free: 'Começar', contact: 'Contato' },
    hero: { secure_badge: '100% Seguro • Hospedado no WordPress', title_prefix: 'Plataforma', title_highlight: 'WordPress', title_suffix: 'Inteligente.', description: 'Segurança absoluta, velocidade na nuvem e propriedade total dos dados.', cta_primary: 'Testar IA', cta_secondary: 'Ver Vídeo', stats: { speed: 'Velocidade', readiness: 'Pronto', intelligence: 'Intel.', ownership: 'Seguro' } },
    offer: { text: 'Ganhe 50% de desconto nos planos anuais', label: 'Oferta!' },
    templates: { title_small: 'Biblioteca', title_large: 'Modelos WordPress Prontos', cats: { ecommerce: 'E-Commerce', business: 'Negócios', blog: 'Blog', portfolio: 'Portfólio' }, preview_btn: 'Visualizar' },
    tech_stack_title: 'Construído com tecnologias recentes',
    why: { title_small: 'Por que MaxiPres?', title_large: 'Projetado para Crescer', subtitle: 'Experiência WordPress totalmente integrada.', speed_title: 'Velocidade Inigualável', speed_desc: 'Hospedagem otimizada para WP.', readiness_title: 'Prontidão Imediata', readiness_desc: 'Lance em minutos.', readiness_btn: 'Ver Modelos', intelligence_title: 'Inteligência', intelligence_desc: 'IA integrada para SEO.', ownership_title: 'Propriedade', ownership_desc: 'Você possui o código 100%.' },
    pricing: { title: 'Planos ideais', subtitle: 'Tudo o que você precisa', plans: { starter: { name: 'Iniciante', features: ['1 Site WP', '5GB SSD', 'SSL Grátis', 'Modelos Básicos'] }, pro: { name: 'Profissional', features: ['3 Sites WP', '20GB NVMe', 'Domínio Grátis', 'Ferramentas IA', 'Suporte 24/7'] }, business: { name: 'Empresarial', features: ['Sites Ilimitados', '100GB Cloud', 'VPS Privado', 'Gerente', 'Backups'] } }, subscribe_btn: 'Assinar', per_month: '/mês', bestseller: 'Mais Vendido' },
    about: { title: 'Nossa História', desc: 'Redefinindo WordPress com IA.', mission_title: 'Missão', mission_desc: 'Empoderar criadores.', values_title: 'Valores', values_desc: 'Propriedade e segurança.', community_title: 'Comunidade', community_desc: 'Parceiro de 10.000 sites.' },
    contact: { title: 'Fale Conosco', subtitle: 'Dúvidas?', sales: 'Vendas', support: 'Suporte', form: { fname: 'Nome', lname: 'Sobrenome', email: 'Email', message: 'Mensagem', submit: 'Enviar' } },
    footer: { desc: 'Plataforma de próxima geração.', product: 'Produto', company: 'Empresa', rights: 'Todos os direitos reservados' }
  },
  it: {
    nav: { home: 'Home', features: 'Funzionalità', ai_tools: 'Strumenti AI', about: 'Perché Maxi?', start_free: 'Inizia', contact: 'Contatti' },
    hero: { secure_badge: '100% Sicuro • Ospitato su WordPress', title_prefix: 'Piattaforma', title_highlight: 'WordPress', title_suffix: 'Intelligente.', description: 'Sicurezza assoluta, velocità cloud e piena proprietà dei dati.', cta_primary: 'Prova AI', cta_secondary: 'Guarda Video', stats: { speed: 'Velocità', readiness: 'Pronto', intelligence: 'Intel.', ownership: 'Sicuro' } },
    offer: { text: 'Ottieni il 50% di sconto sui piani annuali', label: 'Offerta!' },
    templates: { title_small: 'Libreria', title_large: 'Modelli WordPress Pronti', cats: { ecommerce: 'E-Commerce', business: 'Business', blog: 'Blog', portfolio: 'Portfolio' }, preview_btn: 'Anteprima' },
    tech_stack_title: 'Costruito con le ultime tecnologie',
    why: { title_small: 'Perché MaxiPres?', title_large: 'Progettato per Crescere', subtitle: 'Esperienza WordPress integrata.', speed_title: 'Velocità Ineguagliabile', speed_desc: 'Hosting ottimizzato WP.', readiness_title: 'Prontezza Immediata', readiness_desc: 'Lancia in pochi minuti.', readiness_btn: 'Vedi Modelli', intelligence_title: 'Intelligenza', intelligence_desc: 'AI integrata per SEO.', ownership_title: 'Proprietà', ownership_desc: 'Possiedi il codice al 100%.' },
    pricing: { title: 'Piani su misura', subtitle: 'Tutto ciò che serve', plans: { starter: { name: 'Starter', features: ['1 Sito WP', '5GB SSD', 'SSL Gratis', 'Modelli Base'] }, pro: { name: 'Professional', features: ['3 Siti WP', '20GB NVMe', 'Dominio Gratis', 'Strumenti AI', 'Supporto 24/7'] }, business: { name: 'Business', features: ['Siti Illimitati', '100GB Cloud', 'VPS Privato', 'Manager', 'Backup'] } }, subscribe_btn: 'Abbonati', per_month: '/mese', bestseller: 'Più Venduto' },
    about: { title: 'La Nostra Storia', desc: 'Ridefinire WordPress con l\'AI.', mission_title: 'Missione', mission_desc: 'Potenziare gli imprenditori.', values_title: 'Valori', values_desc: 'Proprietà e sicurezza.', community_title: 'Comunità', community_desc: 'Partner di 10.000 siti.' },
    contact: { title: 'Contattaci', subtitle: 'Domande?', sales: 'Vendite', support: 'Supporto', form: { fname: 'Nome', lname: 'Cognome', email: 'Email', message: 'Messaggio', submit: 'Invia' } },
    footer: { desc: 'Piattaforma di nuova generazione.', product: 'Prodotto', company: 'Azienda', rights: 'Tutti i diritti riservati' }
  },
  de: {
    nav: { home: 'Startseite', features: 'Funktionen', ai_tools: 'KI-Tools', about: 'Warum Maxi?', start_free: 'Starten', contact: 'Kontakt' },
    hero: { secure_badge: '100% Sicher • Gehostet auf WordPress', title_prefix: 'Superintelligente', title_highlight: 'WordPress', title_suffix: 'Plattform.', description: 'Absolute Sicherheit, Cloud-Geschwindigkeit und volles Dateneigentum.', cta_primary: 'KI Testen', cta_secondary: 'Video Ansehen', stats: { speed: 'Tempo', readiness: 'Fertig', intelligence: 'Intel.', ownership: 'Sicher' } },
    offer: { text: '50% Rabatt auf Jahrespläne', label: 'Angebot!' },
    templates: { title_small: 'Design-Bibliothek', title_large: 'Startklare WordPress-Vorlagen', cats: { ecommerce: 'E-Commerce', business: 'Business', blog: 'Blog', portfolio: 'Portfolio' }, preview_btn: 'Vorschau' },
    tech_stack_title: 'Gebaut mit neuesten Technologien',
    why: { title_small: 'Warum MaxiPres?', title_large: 'Für Wachstum Entwickelt', subtitle: 'Voll integrierte WordPress-Erfahrung.', speed_title: 'Unübertroffene Geschwindigkeit', speed_desc: 'Für WP optimiertes Hosting.', readiness_title: 'Sofortige Verfügbarkeit', readiness_desc: 'In Minuten starten.', readiness_btn: 'Vorlagen Ansehen', intelligence_title: 'Intelligenz', intelligence_desc: 'Integrierte KI für SEO.', ownership_title: 'Eigentum', ownership_desc: 'Sie besitzen den Code zu 100%.' },
    pricing: { title: 'Passende Pläne', subtitle: 'Alles was Sie brauchen', plans: { starter: { name: 'Starter', features: ['1 WP Seite', '5GB SSD', 'Gratis SSL', 'Basis Vorlagen'] }, pro: { name: 'Professional', features: ['3 WP Seiten', '20GB NVMe', 'Gratis Domain', 'KI Tools', '24/7 Support'] }, business: { name: 'Business', features: ['Unbegrenzte Seiten', '100GB Cloud', 'Privater VPS', 'Manager', 'Backups'] } }, subscribe_btn: 'Abonnieren', per_month: '/Monat', bestseller: 'Bestseller' },
    about: { title: 'Unsere Geschichte', desc: 'WordPress mit KI neu definieren.', mission_title: 'Mission', mission_desc: 'Unternehmer stärken.', values_title: 'Werte', values_desc: 'Eigentum und Sicherheit.', community_title: 'Gemeinschaft', community_desc: 'Partner von 10.000 Seiten.' },
    contact: { title: 'Kontaktieren Sie uns', subtitle: 'Fragen?', sales: 'Vertrieb', support: 'Support', form: { fname: 'Vorname', lname: 'Nachname', email: 'E-Mail', message: 'Nachricht', submit: 'Senden' } },
    footer: { desc: 'Plattform der nächsten Generation.', product: 'Produkt', company: 'Firma', rights: 'Alle Rechte vorbehalten' }
  },
  hu: {
    nav: { home: 'Főoldal', features: 'Funkciók', ai_tools: 'AI Eszközök', about: 'Miért Maxi?', start_free: 'Kezdés', contact: 'Kapcsolat' },
    hero: { secure_badge: '100% Biztonságos • WordPress Alapon', title_prefix: 'Szuperintelligens', title_highlight: 'WordPress', title_suffix: 'Platform.', description: 'Abszolút biztonság, felhő sebesség és teljes adattulajdon.', cta_primary: 'AI Kipróbálása', cta_secondary: 'Videó Megtekintése', stats: { speed: 'Sebesség', readiness: 'Kész', intelligence: 'Intel.', ownership: 'Biztos' } },
    offer: { text: '50% kedvezmény az éves tervekre', label: 'Ajánlat!' },
    templates: { title_small: 'Design Könyvtár', title_large: 'Indításra Kész WordPress Sablonok', cats: { ecommerce: 'E-Kereskedelem', business: 'Üzleti', blog: 'Blog', portfolio: 'Portfólió' }, preview_btn: 'Előnézet' },
    tech_stack_title: 'A legújabb technológiákkal építve',
    why: { title_small: 'Miért a MaxiPres?', title_large: 'Növekedésre Tervezve', subtitle: 'Teljesen integrált WordPress élmény.', speed_title: 'Páratlan Sebesség', speed_desc: 'WP-re optimalizált tárhely.', readiness_title: 'Azonnali Készültség', readiness_desc: 'Indítás percek alatt.', readiness_btn: 'Sablonok', intelligence_title: 'Intelligencia', intelligence_desc: 'Beépített AI eszközök.', ownership_title: 'Tulajdon', ownership_desc: '100%-ban az öné a kód.' },
    pricing: { title: 'Tervek az ön céljaihoz', subtitle: 'Minden egy helyen', plans: { starter: { name: 'Kezdő', features: ['1 WP Oldal', '5GB SSD', 'Ingyen SSL', 'Alap Sablonok'] }, pro: { name: 'Profi', features: ['3 WP Oldal', '20GB NVMe', 'Ingyen Domain', 'AI Eszközök', '24/7 Támogatás'] }, business: { name: 'Üzleti', features: ['Korlátlan Oldal', '100GB Cloud', 'Privát VPS', 'Menedzser', 'Biztonsági Mentés'] } }, subscribe_btn: 'Feliratkozás', per_month: '/hó', bestseller: 'Legnépszerűbb' },
    about: { title: 'Történetünk', desc: 'A WordPress újradefiniálása AI-val.', mission_title: 'Küldetés', mission_desc: 'Vállalkozók támogatása.', values_title: 'Értékek', values_desc: 'Tulajdon és biztonság.', community_title: 'Közösség', community_desc: '10 000 oldal partnere.' },
    contact: { title: 'Lépjen kapcsolatba', subtitle: 'Kérdése van?', sales: 'Értékesítés', support: 'Támogatás', form: { fname: 'Keresztnév', lname: 'Vezetéknév', email: 'Email', message: 'Üzenet', submit: 'Küldés' } },
    footer: { desc: 'Következő generációs platform.', product: 'Termék', company: 'Cég', rights: 'Minden jog fenntartva' }
  }
};