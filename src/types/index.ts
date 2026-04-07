export interface NavItem {
  label: string;
  href?: string;
  description?: string;
  children?: NavItem[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface CustomerStory {
  id: string;
  company: string;
  logo?: string;
  coverImage: string;
  description: string;
  href: string;
}

export interface CustomerLogo {
  name: string;
  logo: React.ReactNode;
}

export interface FeatureCard {
  tag: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
  colSpan?: number;
  rowSpan?: number;
}

export interface PricingTier {
  name: string;
  price: string | null;
  period?: string;
  description?: string;
  cta: { label: string; href: string };
  features: string[];
  popular?: boolean;
}

export interface Metric {
  value: string;
  label: string;
}
