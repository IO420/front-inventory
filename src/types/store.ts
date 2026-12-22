export type StoreTemplateKey = "default" | "modern" | "minimal";

export interface PublicOrganization {
  id_organization: number;
  organizationsName: string;
  slug: string;
  tagline?: string;
  logoUrl?: string;
}

export interface StoreCategory {
  id_product_type: number;
  name: string;
}

export interface PublicProduct {
  id_product: number;
  name: string;
  image: string | null;
  price: number;
  categories: StoreCategory[];
}

export interface StoreThemeConfig {
  template?: StoreTemplateKey;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  logoUrl?: string;
  heroBadge?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroButtonText?: string;
  heroImageUrl?: string;
  promoBadge?: string;
  promoTitle?: string;
  promoSubtitle?: string;
  promoButtonText?: string;
}

export interface PublicStoreData {
  organization: PublicOrganization;
  products: PublicProduct[];
  categories?: StoreCategory[];
  themeConfig?: StoreThemeConfig;
}

export interface StoreTemplateProps {
  organization: PublicOrganization;
  products?: PublicProduct[];
  categories?: StoreCategory[];
  config?: StoreThemeConfig;
}
