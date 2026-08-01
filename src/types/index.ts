export interface SiteSettings {
  id: string;
  studio_name: string;
  tagline: string;
  logo_url?: string;
  contact_email: string;
  contact_phone: string;
  address: string;
  social_links: {
    instagram?: string;
    vimeo?: string;
    youtube?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface HeroContent {
  id: string;
  headline: string;
  subtext: string;
  image_url: string;
  cta_label: string;
  cta_link: string;
  badge_text?: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  logo_url: string;
  sort_order: number;
}

export interface Feature {
  id: string;
  icon: string; // lucide icon name or svg
  accent_color: string; // 'orange' | 'indigo' | 'red' | 'yellow' | 'teal'
  title: string;
  description: string;
  sort_order: number;
}

export interface TimelineStep {
  icon: string;
  title: string;
  description: string;
  step_number: number;
}

export interface FeaturedProject {
  id: string;
  title: string;
  image_url: string;
  video_url?: string;
  timeline: TimelineStep[];
  cta_label: string;
  cta_link: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string; // 'Cinematography', 'Commercial', 'Music Video', 'Documentary'
  year: number;
  thumbnail_url: string;
  description: string;
  video_url: string;
  client_name?: string;
  sort_order: number;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  client_name: string;
  role_company: string;
  avatar_url?: string;
  quote: string;
  rating: number;
  project_title?: string;
}

export interface Profile {
  id: string;
  email: string;
  is_admin: boolean;
  name?: string;
}

export interface DBStore {
  site_settings: SiteSettings;
  hero_content: HeroContent;
  client_logos: ClientLogo[];
  features: Feature[];
  featured_project: FeaturedProject;
  portfolio_projects: PortfolioProject[];
  testimonials: Testimonial[];
  media_assets: string[];
}
