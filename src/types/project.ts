export type ProjectCategory = 'platform' | 'web' | 'app';

/** Where an app currently sits on its route to a store. */
export type AppStatus = 'live' | 'closed-testing' | 'coming-soon';

export type AppPlatform = 'ios' | 'android';

export interface Project {
  title: string;
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  sector: string;
  tagline: string;
  description: string;
  overview: string;
  year: string;
  tech: string[];
  services: string[];
  features: string[];
  liveUrl?: string;
  liveLabel?: string;
  /** When true, embed the live site (liveUrl) in the card/hero. Only for sites that allow framing. */
  liveEmbed?: boolean;
  /** Only set once the listing is public — closed-testing builds have no shareable link. */
  playStoreUrl?: string;
  appStoreUrl?: string;
  /** Release stage per store; a platform left out means the app isn't planned there. */
  platforms?: Partial<Record<AppPlatform, AppStatus>>;
  /** Optional real screenshot at /public/projects/<slug>.* — overrides the generated cover. */
  image?: string;
  /** Brand mark at /public/projects/<slug>-logo.png, shown on a tinted plate as the cover. */
  logo?: string;
  /** Optional real screenshots shown in a gallery on the project detail page. */
  gallery?: { src: string; alt: string }[];
  cover: { from: string; to: string };
  featured?: boolean;
}
