"use client";

import { useMemo, useRef } from "react";
import { PublicProduct } from "@/types/store";
import StoreProductCard from "./StoreProductCard";
import styles from "./storeCatalogContent.module.css";

interface StoreCatalogContentProps {
  products: PublicProduct[];
  featuredProducts: PublicProduct[];
  selectedCategory: string | number | "all";
  searchQuery: string;
  onResetFilters: () => void;
  catalogRef?: React.RefObject<HTMLElement | null>;
}

interface NetflixRowProps {
  id: string;
  title: string;
  icon?: React.ReactNode;
  badgeCount?: number;
  products: PublicProduct[];
}

function NetflixProductRow({
  id,
  title,
  icon,
  badgeCount,
  products,
}: NetflixRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.rowSection} aria-labelledby={id}>
      <div className={styles.rowHeader}>
        <div className={styles.rowTitleGroup}>
          {icon}
          <h2 id={id} className={styles.rowTitle}>
            {title}
          </h2>
          {typeof badgeCount === "number" && (
            <span className={styles.countBadge}>{badgeCount}</span>
          )}
        </div>

        <div className={styles.rowControls}>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => scrollTrack("left")}
            aria-label={`Desplazar ${title} a la izquierda`}
          >
            ‹
          </button>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => scrollTrack("right")}
            aria-label={`Desplazar ${title} a la derecha`}
          >
            ›
          </button>
        </div>
      </div>

      <div className={styles.rowWrapper}>
        <button
          type="button"
          className={`${styles.edgeArrow} ${styles.edgeArrowLeft}`}
          onClick={() => scrollTrack("left")}
          aria-label="Anterior"
        >
          ‹
        </button>

        <div ref={trackRef} className={styles.netflixTrack}>
          {products.map((product) => (
            <div key={product.id_product} className={styles.netflixSlide}>
              <StoreProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.edgeArrow} ${styles.edgeArrowRight}`}
          onClick={() => scrollTrack("right")}
          aria-label="Siguiente"
        >
          ›
        </button>
      </div>
    </section>
  );
}

export default function StoreCatalogContent({
  products,
  featuredProducts,
  selectedCategory,
  searchQuery,
  onResetFilters,
  catalogRef,
}: StoreCatalogContentProps) {
  const isFiltering = selectedCategory !== "all" || searchQuery.trim() !== "";

  const productsByCategory = useMemo(() => {
    const groups = new Map<
      string | number,
      {
        categoryId: string | number;
        categoryName: string;
        items: PublicProduct[];
      }
    >();

    products.forEach((product) => {
      const productCategories = Array.isArray(product.categories)
        ? product.categories
        : [];

      if (productCategories.length === 0) {
        const key = "general";
        if (!groups.has(key)) {
          groups.set(key, {
            categoryId: key,
            categoryName: "Otros productos",
            items: [],
          });
        }
        groups.get(key)!.items.push(product);
        return;
      }

      productCategories.forEach((cat) => {
        if (!groups.has(cat.id_product_type)) {
          groups.set(cat.id_product_type, {
            categoryId: cat.id_product_type,
            categoryName: cat.name || "Otros productos",
            items: [],
          });
        }
        groups.get(cat.id_product_type)!.items.push(product);
      });
    });

    return Array.from(groups.values());
  }, [products]);

  return (
    <section ref={catalogRef} className={styles.mainContent}>
      {!isFiltering && featuredProducts.length > 0 && (
        <NetflixProductRow
          id="featured-heading"
          title="Productos Destacados"
          icon={
            <span className={styles.sectionIcon} aria-hidden="true">
              ✦
            </span>
          }
          products={featuredProducts}
        />
      )}

      {products.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyEmoji} aria-hidden="true">
            🔍
          </span>
          <h3>No encontramos productos</h3>
          <p>
            Prueba con otro término de búsqueda o selecciona otra categoría.
          </p>
          <button
            type="button"
            className={styles.resetFiltersBtn}
            onClick={onResetFilters}
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className={styles.categoriesCatalog}>
          {isFiltering && (
            <div className={styles.filterStatusBar}>
              <span>
                Mostrando <strong>{products.length}</strong> producto(s)
              </span>
              <button
                type="button"
                className={styles.clearFilterLink}
                onClick={onResetFilters}
              >
                Limpiar filtros ✕
              </button>
            </div>
          )}

          {productsByCategory.map((group) => (
            <NetflixProductRow
              key={group.categoryId}
              id={`cat-heading-${group.categoryId}`}
              title={group.categoryName}
              badgeCount={group.items.length}
              icon={<span className={styles.categoryDot} aria-hidden="true" />}
              products={group.items}
            />
          ))}
        </div>
      )}
    </section>
  );
}
//IO
