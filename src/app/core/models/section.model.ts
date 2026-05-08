export type SectionType = 'header' | 'hero' | 'about' | 'features' | 'contact' | 'footer';

export interface SectionStyle {
  backgroundColor: string;
  textColor: string;
  padding: string;
}

export interface HeroData {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
}

export interface AboutData {
  title: string;
  description: string;
  image: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesData {
  title: string;
  items: Feature[];
}

export interface ContactData {
  title: string;
  email: string;
  phone: string;
  showForm: boolean;
}

export interface FooterData {
  companyName: string;
  links: { label: string; url: string }[];
  copyright: string;
}

export interface Section {
  id: string;
  type: SectionType;
  data: SectionData;
  style: SectionStyle;
  visible: boolean;
}


export interface NavLink {
  label: string;
  url: string;
}

export interface HeaderData {
  logo: string;
  logoImage: string;
  links: NavLink[];
  ctaText: string;
  ctaLink: string;
  sticky: boolean;
}

export type SectionData = HeaderData | HeroData | AboutData | FeaturesData | ContactData | FooterData;

export interface PageTemplate {
  id: string;
  name: string;
  thumbnail: string;
  sections: Omit<Section, 'id'>[];
}
