"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProductDetailResponse } from "@/types/product";
import styles from "./productDetail.module.css";
import Image from "next/image";
import DataGrid from "@/components/Table/Grid/Table";
import { batchColumns, BatchTableRow } from "./batchColumns";
import {
  updateInventoryBatchesAction,
  UpdateBatchPayload,
} from "@/actions/inventory/updateInventoryBatches";

interface ProductDetailViewProps {
  detail: ProductDetailResponse;
  isModal: boolean;
}

export default function ProductDetailView({
  detail,
  isModal,
}: ProductDetailViewProps) {
  const router = useRouter();
  const { product, batches } = detail;
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleClose = () => {
    if (isModal) {
      router.back();
    } else {
      router.push("/inventory");
    }
  };

  useEffect(() => {
    if (!isModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModal]);

  const batchRows: BatchTableRow[] = useMemo(
    () =>
      batches.map((batch) => ({
        ...batch,
        unit_cost: Number(batch.unit_cost) / 100,
        supplier_name: batch.supplier?.name || "Sin proveedor",
        stock_summary: `${batch.remaining_quantity} / ${batch.initial_quantity}`,
      })),
    [batches],
  );

  const handleSaveBatches = async (changes: Partial<BatchTableRow>[]) => {
    setSaveError(null);
    setSaveSuccess(false);

    const payload: UpdateBatchPayload[] = changes
      .filter((item) => item.id_batch !== undefined)
      .map((item) => ({
        id_batch: Number(item.id_batch),
        ...(item.unit_cost !== undefined && {
          unit_cost: Math.round(Number(item.unit_cost) * 100),
        }),
        ...(item.ubication !== undefined && {
          ubication: item.ubication,
        }),
      }));

    if (payload.length === 0) return;

    const result = await updateInventoryBatchesAction(payload);

    if (!result.success) {
      if (result.status === 401) {
        router.push("/login");
        return;
      }
      setSaveError(
        Array.isArray(result.error)
          ? result.error.join(", ")
          : result.error || "No se pudieron guardar los cambios.",
      );
      return;
    }

    setSaveSuccess(true);
    router.refresh();
  };

  if (!product) return null;

  const isLowStock = detail.quantity <= detail.minimum_stock;

  const cardContent = (
    <article className={styles.card} onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        className={styles.closeCardButton}
        onClick={handleClose}
      >
        ✕ {isModal ? "Cerrar" : "Volver"}
      </button>

      <header className={styles.header}>
        <div className={styles.productImageWrapper}>
          <Image
            src={product.image || "/book.png"}
            alt={product.name}
            fill
            sizes="68px"
            className={styles.productImage}
          />
        </div>

        <div className={styles.headerInfo}>
          <div className={styles.badgeRow}>
            {product.brand && (
              <span className={styles.brandBadge}>{product.brand}</span>
            )}
            {detail.sku && (
              <span className={styles.skuText}>SKU: {detail.sku}</span>
            )}
            {product.barcode && (
              <span className={styles.skuText}>• Cód: {product.barcode}</span>
            )}
          </div>
          <h2>{product.name}</h2>
          {product.description && (
            <p className={styles.description}>{product.description}</p>
          )}
        </div>
      </header>

      <div className={styles.body}>
        <div className={styles.metricsGrid}>
          <div className={`${styles.metricBox} ${styles.metricBoxHighlight}`}>
            <span>Precio de venta</span>
            <strong>
              $
              {Number(detail.sale_price).toLocaleString("es-MX", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>
            <small>MXN por unidad</small>
          </div>

          <div className={styles.metricBox}>
            <span>Stock disponible</span>
            <strong className={isLowStock ? styles.lowStock : undefined}>
              {detail.quantity}
            </strong>
            <small>Mínimo requerido: {detail.minimum_stock}</small>
          </div>

          <div className={styles.metricBox}>
            <span>Ubicación general</span>
            <strong>{detail.ubication || "N/A"}</strong>
            <small>En almacén</small>
          </div>

          <div className={styles.metricBox}>
            <span>Categoría / Unidad</span>
            <strong>{product.unit?.name || "Pieza"}</strong>
            <small>{product.productType?.name || "General"}</small>
          </div>
        </div>

        <div>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionBadge}>{batches.length}</span>
            <div>
              <h3>Lotes registrados en sucursal</h3>
              <p>
                Haz clic en el costo unitario o ubicación de un lote para
                editarlo
              </p>
            </div>
          </div>

          {saveError && (
            <p
              style={{
                color: "#b52e36",
                fontSize: "12px",
                marginBottom: "8px",
              }}
            >
              {saveError}
            </p>
          )}
          {saveSuccess && (
            <p
              style={{
                color: "#15803d",
                fontSize: "12px",
                marginBottom: "8px",
              }}
            >
              Cambios guardados correctamente.
            </p>
          )}

          <DataGrid
            columns={batchColumns}
            data={batchRows}
            idField="id_batch"
            setActiveInput={() => {}}
            onSave={handleSaveBatches}
            activeEditButton={true}
            rightEditButton={true}
            lockSavedData={true}
            emptyMessage="No hay lotes registrados para este producto."
            pagination={true}
            rowsPerPage={5}
            fontSize="12px"
            width="100%"
          />
        </div>
      </div>

      <footer className={styles.footer}>
        <span className={styles.footerMeta}>
          ID Inventario: #{detail.id_inventory} • ID Producto: #
          {detail.id_product}
        </span>
        <button
          type="button"
          className={styles.closePrimaryButton}
          onClick={handleClose}
        >
          {isModal ? "Listo" : "Volver al inventario"}
        </button>
      </footer>
    </article>
  );

  if (isModal) {
    return (
      <div className={styles.modalOverlay} onClick={handleClose}>
        {cardContent}
      </div>
    );
  }

  return <section className={styles.pageContainer}>{cardContent}</section>;
}
//IO
