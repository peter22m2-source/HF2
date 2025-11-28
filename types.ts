export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface SeoResult {
  title: string;
  metaDescription: string;
  keywords: string[];
  suggestions: string;
}

export enum AppSection {
  HOME = 'home',
  SERVICES = 'services',
  ABOUT = 'about',
  SEO_TOOLS = 'seo-tools',
  CONTACT = 'contact'
}

export type LanguageCode = 'ar' | 'en' | 'fr' | 'es' | 'pt' | 'it' | 'de' | 'hu';

export interface Language {
  code: LanguageCode;
  name: string;
  flag: string;
  dir: 'rtl' | 'ltr';
}

export interface Translation {
  nav: {
    home: string;
    features: string;
    ai_tools: string;
    about: string;
    start_free: string;
    contact: string;
  };
  hero: {
    secure_badge: string;
    title_prefix: string;
    title_highlight: string;
    title_suffix: string;
    description: string;
    cta_primary: string;
    cta_secondary: string;
    stats: {
      speed: string;
      readiness: string;
      intelligence: string;
      ownership: string;
    };
  };
  offer: {
    text: string;
    label: string;
  };
  templates: {
    title_small: string;
    title_large: string;
    cats: {
      ecommerce: string;
      business: string;
      blog: string;
      portfolio: string;
    };
    preview_btn: string;
  };
  tech_stack_title: string;
  why: {
    title_small: string;
    title_large: string;
    subtitle: string;
    speed_title: string;
    speed_desc: string;
    readiness_title: string;
    readiness_desc: string;
    readiness_btn: string;
    intelligence_title: string;
    intelligence_desc: string;
    ownership_title: string;
    ownership_desc: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    plans: {
      starter: { name: string; features: string[] };
      pro: { name: string; features: string[] };
      business: { name: string; features: string[] };
    };
    subscribe_btn: string;
    per_month: string;
    bestseller: string;
  };
  about: {
    title: string;
    desc: string;
    mission_title: string;
    mission_desc: string;
    values_title: string;
    values_desc: string;
    community_title: string;
    community_desc: string;
  };
  contact: {
    title: string;
    subtitle: string;
    sales: string;
    support: string;
    form: {
      fname: string;
      lname: string;
      email: string;
      message: string;
      submit: string;
    }
  };
  footer: {
    desc: string;
    product: string;
    company: string;
    rights: string;
  };
}