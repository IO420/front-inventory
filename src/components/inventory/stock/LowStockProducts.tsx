"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { tableProduct } from "@/components/product/columns";
import { Product } from "@/types/product";
import { InventoryEntryData } from "@/types/inventory";
import DataGrid from "@/components/Table/Grid/Table";
import styles from "./lowStockProducts.module.css";
import InventoryEntryCard from "../InventoryEntryCard";
import { registerInventoryEntryAction } from "@/actions/private/inventory/registerInventoryEntry";

interface LowStockProductsProps {
  initialProducts: Product[];
}

export default function LowStockProducts({
  initialProducts,
}: LowStockProductsProps) {
  const router = useRouter();
  const [filterTerm, setFilterTerm] = useState("");
  const [showCreateProduct, setShowCreateProduct] = useState(false);

  const formattedProducts = useMemo(() => {
    const query = filterTerm.trim().toLowerCase();

    return (initialProducts ?? [])
      .filter((item) => {
        if (!query) return true;
        const nameMatch = item.name?.toLowerCase().includes(query);
        const skuMatch = item.sku?.toLowerCase().includes(query);
        const brandMatch = item.brand?.toLowerCase().includes(query);
        return Boolean(nameMatch || skuMatch || brandMatch);
      })
      .map((item) => ({
        ...item,
        price: Number(item.price ?? 0) / 100,
      }));
  }, [initialProducts, filterTerm]);

  const handleTransferClick = async (row: Product) => {};

  async function handleInventoryEntry(data: InventoryEntryData) {
    const result = await registerInventoryEntryAction(data);

    if (!result.success) {
      const message = Array.isArray(result.error)
        ? result.error.join(", ")
        : result.error;
      throw new Error(message);
    }

    setShowCreateProduct(false);
    router.refresh();
  }

  const handleRowClick = (row: Product) => {
    if (!row.id_product) return;
    router.push(`/inventory/${row.id_product}`);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerInfo}>
          <div className={styles.alertBadge}>!</div>
          <div className={styles.titleGroup}>
            <h1>Productos con Stock Bajo</h1>
            <p>
              Artículos cuya existencia actual es menor o igual al stock mínimo
              configurado
            </p>
          </div>
        </div>

        <span className={styles.summaryBadge}>
          {initialProducts.length}{" "}
          {initialProducts.length === 1
            ? "producto en alerta"
            : "productos en alerta"}
        </span>
      </header>

      {initialProducts.length > 0 && (
        <div className={styles.filterWrapper}>
          <div className={styles.searchBarWrapper}>
            <Image
              src="/lupa.png"
              width={20}
              height={20}
              alt="Filtrar"
              className={styles.searchIcon}
            />
            <input
              className={styles.input}
              type="text"
              value={filterTerm}
              onChange={(e) => setFilterTerm(e.target.value)}
              placeholder="Filtrar por nombre, SKU o marca..."
            />
            {filterTerm && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={() => setFilterTerm("")}
              >
                Limpiar
              </button>
            )}
          </div>
        </div>
      )}

      {initialProducts.length === 0 ? (
        <div className={styles.emptyState}>
          <h3>No hay productos con stock bajo</h3>
          <p>
            Todos los artículos activos de la sucursal se encuentran por encima
            de su stock mínimo.
          </p>
        </div>
      ) : (
        <section className={styles.containerTable}>
          <DataGrid
            columns={tableProduct(handleTransferClick)}
            data={formattedProducts}
            setActiveInput={() => {}}
            idField="id_inventory"
            fontSize="12px"
            pagination={true}
            rowsPerPage={15}
            width="100%"
            activeAddButton={true}
            onAddRow={() => setShowCreateProduct(true)}
            onRowClick={handleRowClick}
          />
        </section>
      )}

      {showCreateProduct && (
        <section style={{ position: "absolute", top: "0", width: "100%" }}>
          <InventoryEntryCard
            onClose={() => setShowCreateProduct(false)}
            onSubmit={handleInventoryEntry}
          />
        </section>
      )}
    </div>
  );
}
//IO
