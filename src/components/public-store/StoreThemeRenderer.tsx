import { ComponentType } from "react";
import dynamic from "next/dynamic";
import {
  PublicOrganization,
  PublicProduct,
  StoreCategory,
  StoreThemeConfig,
  StoreTemplateKey,
  StoreTemplateProps,
} from "@/types/store";
import { DEFAULT_THEME_CONFIG } from "./mockStoreData";

const TEMPLATES: Record<StoreTemplateKey, ComponentType<StoreTemplateProps>> = {
  default: dynamic<StoreTemplateProps>(() => import("./DefaultTemplate")),
  modern: dynamic<StoreTemplateProps>(() => import("./DefaultTemplate")),
  minimal: dynamic<StoreTemplateProps>(() => import("./DefaultTemplate")),
};

interface StoreThemeRendererProps {
  organization: PublicOrganization;
  products: PublicProduct[];
  categories?: StoreCategory[];
  themeConfig?: StoreThemeConfig;
}

export function StoreThemeRenderer({
  organization,
  products,
  categories,
  themeConfig,
}: StoreThemeRendererProps) {
  const activeConfig: StoreThemeConfig = {
    ...DEFAULT_THEME_CONFIG,
    ...themeConfig,
  };

  console.log("productos", products);

  const templateKey: StoreTemplateKey = activeConfig.template || "default";
  const SelectedTemplate = TEMPLATES[templateKey] || TEMPLATES.default;

  const brandStyles = {
    "--primary-color": activeConfig.primaryColor || "#0b63e5",
    "--brand-primary": activeConfig.primaryColor || "#0b63e5",
    "--brand-secondary": activeConfig.secondaryColor || "#ebf3fe",
    width: "100%",
  } as React.CSSProperties;

  return (
    <div style={brandStyles}>
      <SelectedTemplate
        organization={organization}
        products={products}
        categories={categories}
        config={activeConfig}
      />
    </div>
  );
}
//IO
