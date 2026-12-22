"use client";

import { useEffect, useMemo, useState } from "react";
import { StoreCategory } from "@/types/store";
import styles from "./storeCategoriesBar.module.css";

interface StoreCategoriesBarProps {
  categories: StoreCategory[];
  selectedCategory: number | "all";
  onSelectCategory: (categoryId: number | "all") => void;
}

export default function StoreCategoriesBar({
  categories,
  selectedCategory,
  onSelectCategory,
}: StoreCategoriesBarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [categories, query]);

  const handleSelect = (categoryId: number | "all") => {
    onSelectCategory(categoryId);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setQuery("");
  };

  return (
    <section className={styles.section} aria-label="Categorías de productos">
      <div className={styles.stripRow} role="tablist" aria-label="Filtros rápidos">
        <button
          type="button"
          className={`${styles.pill} ${
            selectedCategory === "all" ? styles.pillActive : ""
          }`}
          onClick={() => onSelectCategory("all")}
          aria-pressed={selectedCategory === "all"}
        >
          Todas
        </button>

        {categories.map((category) => {
          const isActive = selectedCategory === category.id_product_type;
          return (
            <button
              key={category.id_product_type}
              type="button"
              className={`${styles.pill} ${isActive ? styles.pillActive : ""}`}
              onClick={() =>
                handleSelect(isActive ? "all" : category.id_product_type)
              }
              aria-pressed={isActive}
            >
              {category.name}
            </button>
          );
        })}

        {categories.length > 0 && (
          <button
            type="button"
            className={`${styles.pill} ${styles.pillMore}`}
            onClick={() => setIsModalOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
          >
            Ver todas ({categories.length})
          </button>
        )}
      </div>

      {isModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Todas las categorías"
          onClick={closeModal}
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div>
                <h3 className={styles.modalTitle}>Categorías</h3>
                <p className={styles.modalSubtitle}>
                  {categories.length} disponibles
                </p>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                onClick={closeModal}
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <div className={styles.modalSearchRow}>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar categoría..."
                className={styles.modalSearch}
                autoFocus
              />
              <button
                type="button"
                className={styles.modalResetBtn}
                onClick={() => {
                  handleSelect("all");
                  setQuery("");
                }}
              >
                Mostrar todas
              </button>
            </div>

            <div className={styles.modalPills}>
              {filteredCategories.map((category) => {
                const isActive = selectedCategory === category.id_product_type;
                return (
                  <button
                    key={category.id_product_type}
                    type="button"
                    className={`${styles.modalPill} ${
                      isActive ? styles.modalPillActive : ""
                    }`}
                    onClick={() => {
                      handleSelect(
                        isActive ? "all" : category.id_product_type,
                      );
                      setQuery("");
                    }}
                  >
                    {category.name}
                  </button>
                );
              })}

              {filteredCategories.length === 0 && (
                <p className={styles.modalSubtitle}>
                  No hay categorías que coincidan con &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
//IO