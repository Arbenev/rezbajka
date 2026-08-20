export type Locale = "ru" | "sr";

export const LOCALES: readonly Locale[] = ["ru", "sr"];
export const DEFAULT_LOCALE: Locale = "ru";

export interface NavLink {
  href: string;
  label: string;
}

export interface CardCopy {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

export interface PrintingCategory {
  title: string;
  description: string;
  examples: readonly string[];
  href: string;
  linkLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export interface StoryPanel {
  id: string;
  alt: string;
  caption: string;
}

export interface StoryFact {
  value: string;
  label: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };

  skipToContent: string;
  localeSwitchLabel: string;

  header: {
    logoLabel: string;
    nav: readonly NavLink[];
    cta: string;
  };

  hero: {
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    tags: readonly string[];
    caption: string;
  };

  story: {
    eyebrow: string;
    title: string;
    intro: string;
    panels: readonly StoryPanel[];
    stripHint: string;
    factsTitle: string;
    facts: readonly StoryFact[];
  };

  metal: {
    eyebrow: string;
    labelTitle: string;
    labelText: string;
    cards: readonly CardCopy[];
  };

  printing: {
    eyebrow: string;
    labelTitle: string;
    labelText: string;
    categories: readonly PrintingCategory[];
  };

  process: {
    eyebrow: string;
    title: string;
    lede: string;
    steps: readonly ProcessStep[];
  };

  why: {
    eyebrow: string;
    labelTitle: string;
    labelText: string;
    points: readonly CardCopy[];
  };

  ctaForm: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    subtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      contact: string;
      contactPlaceholder: string;
      project: string;
      projectPlaceholder: string;
      requiredError: string;
    };
    categoryPrefill: Readonly<Record<string, string>>;
    submit: string;
    submitting: string;
    successTitle: string;
    successText: string;
    errorTitle: string;
    errorText: string;
    privacyNote: string;
  };

  footer: {
    tagline: string;
    contactsTitle: string;
    email: string;
    messengers: readonly NavLink[];
    location: string;
    copyright: string;
  };
}
