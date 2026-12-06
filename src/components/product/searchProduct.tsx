"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { tableProduct } from "@/components/product/columns";
import { Product } from "@/types/product";
import { registerInventoryEntryAction } from "@/actions/inventory/registerInventoryEntry";
import { InventoryEntryData } from "@/types/inventory";
import DataGrid from "@/components/Table/Grid/Table";
import Image from "next/image";
import styles from "./searchProduct.module.css";
import InventoryEntryCard from "../inventory/InventoryEntryCard";

interface SearchProductProps {
  initialProducts: Product[];
  searchQuery: string;
}

export default function SearchProduct({
  initialProducts,
  searchQuery,
}: SearchProductProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(searchQuery);
  const [error, setError] = useState<string | null>(null);
  const [showCreateProduct, setShowCreateProduct] = useState(false);

  useEffect(() => {
    setSearchTerm(searchQuery);
  }, [searchQuery]);

  const formattedProducts = useMemo(
    () =>
      (initialProducts ?? []).map((item) => ({
        ...item,
        price: Number(item.price ?? 0) / 100,
      })),
    [initialProducts],
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmed = searchTerm.trim();
    if (!trimmed) return;

    router.push(`?product=${encodeURIComponent(trimmed)}`);
  }

  const handleTransferClick = async (row: Product) => {};

  async function handleInventoryEntry(data: InventoryEntryData) {
    const result = await registerInventoryEntryAction(data);

    if (!result.success) {
      if (result.status === 401) {
        router.push("/login");
        return;
      }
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
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <p className={styles.errorMessage}>{error}</p>}

        <div className={styles.searchBarWrapper}>
          <div className={styles.inputContainer}>
            <Image
              src="/lupa.png"
              width={20}
              height={20}
              alt="Buscar"
              className={styles.searchIcon}
            />
            <input
              className={styles.input}
              name="ProductName"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ingresa tu búsqueda..."
              required
            />
          </div>

          <button type="submit" className={styles.searchButton}>
            Buscar
          </button>
        </div>
      </form>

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

      {showCreateProduct && (
        <section style={{ position: "absolute", top: "0", width: "100%" }}>
          <InventoryEntryCard
            onClose={() => setShowCreateProduct(false)}
            onSubmit={handleInventoryEntry}
          />
        </section>
      )}
    </>
  );
}
//IO
