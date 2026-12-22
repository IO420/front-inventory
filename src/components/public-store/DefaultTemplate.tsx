"use client";

import { useMemo, useRef, useState } from "react";
import {
  PublicOrganization,
  PublicProduct,
  StoreCategory,
  StoreThemeConfig,
} from "@/types/store";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "./mockStoreData";
import StoreHeroBanner from "./StoreHeroBanner";
import StoreCategoriesBar from "./StoreCategoriesBar";
import StoreCatalogContent from "./catalogContent/StoreCatalogContent";
import Footer from "./footer/Footer";
import styles from "./defaultTemplate.module.css";

interface TemplateProps {
  organization: PublicOrganization;
  products?: PublicProduct[];
  categories?: StoreCategory[];
  config?: StoreThemeConfig;
}

export default function DefaultTemplate({
  organization,
  products = [],
  categories = [],
}: TemplateProps) {
  const getProductCategories = (p: PublicProduct): StoreCategory[] =>
    Array.isArray(p.categories) ? p.categories : [];

  const getCategoryId = (p: PublicProduct): number | undefined =>
    getProductCategories(p)[0]?.id_product_type;

  const getCategoryName = (p: PublicProduct): string =>
    getProductCategories(p)[0]?.name ?? "General";

  const sourceProducts = products.length > 0 ? products : MOCK_PRODUCTS;

  const activeProducts = sourceProducts;

  const activeCategories = useMemo<StoreCategory[]>(() => {
    if (categories.length > 0) return categories;
    if (products.length > 0) {
      const map = new Map<string | number, StoreCategory>();
      activeProducts.forEach((p) => {
        const catId = getCategoryId(p);
        if (catId != null && !map.has(catId)) {
          map.set(catId, {
            id_product_type: catId,
            name: getCategoryName(p),
          });
        }
      });
      return Array.from(map.values());
    }
    return MOCK_CATEGORIES;
  }, [categories, products.length, activeProducts]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | "all">(
    "all",
  );

  const catalogRef = useRef<HTMLElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    return activeProducts.filter((product) => {
      if (
        selectedCategory !== "all" &&
        getCategoryId(product) !== selectedCategory
      ) {
        return false;
      }
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        return (
          product.name.toLowerCase().includes(q) ||
          getCategoryName(product).toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeProducts, selectedCategory, searchQuery]);

  const featuredProducts = useMemo(
    () => activeProducts.slice(0, 10),
    [activeProducts],
  );

  if (!organization) return null;

  return (
    <div>
      <StoreHeroBanner />

      <div ref={categoriesRef} className={styles.categoriesOverlap}>
        <StoreCategoriesBar
          categories={activeCategories}
          selectedCategory={selectedCategory}
          onSelectCategory={(catId) => setSelectedCategory(catId)}
        />
      </div>

      <StoreCatalogContent
        catalogRef={catalogRef}
        products={filteredProducts}
        featuredProducts={featuredProducts}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onResetFilters={() => {
          setSelectedCategory("all");
          setSearchQuery("");
        }}
      />

      <Footer organizationName={organization.organizationsName} />
    </div>
  );
}
//IO