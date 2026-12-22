import { PublicProduct, StoreCategory, StoreThemeConfig } from "@/types/store";

export const DEFAULT_THEME_CONFIG: StoreThemeConfig = {
  template: "default",
  primaryColor: "#0b63e5",
  accentColor: "#3b82f6",
  heroBadge: "Todo lo que necesitas",
  heroTitle: "Papelería y más,\nen un solo lugar",
  heroSubtitle: "Encuentra tus productos favoritos con la mejor calidad.",
  heroButtonText: "Explorar productos",
  promoBadge: "Calidad garantizada",
  promoTitle: "Tus útiles siempre contigo",
  promoSubtitle: "Ideales para la escuela, la oficina y mucho más.",
  promoButtonText: "Descubrir más",
};

export const MOCK_CATEGORIES: StoreCategory[] = [
  { id_product_type: 2, name: "Pintura Acrílica" },
  { id_product_type: 3, name: "Colores" },
  { id_product_type: 4, name: "Creative" },
  { id_product_type: 12, name: "Acuarelas" },
  { id_product_type: 13, name: "Gold edition" },
  { id_product_type: 14, name: "Plumones de agua" },
  { id_product_type: 15, name: "Plumones acrílicos" },
  { id_product_type: 16, name: "Pistola de silicon" },
  { id_product_type: 17, name: "Profesional" },
];

export const MOCK_PRODUCTS: PublicProduct[] = [];
