"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { ProductDetailResponse } from "@/types/product";
import styles from "./productDetail.module.css";
import Image from "next/image";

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

  if (!product) return null;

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
              <p>Desglose de existencias activas, costos y proveedores</p>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            {batches.length === 0 ? (
              <div className={styles.emptyBatches}>
                No hay lotes registrados para este producto.
              </div>
            ) : (
              <table className={styles.batchTable}>
                <thead>
                  <tr>
                    <th>Lote</th>
                    <th>Proveedor</th>
                    <th>Disponible / Inicial</th>
                    <th>Costo unitario</th>
                    <th>Ubicación</th>
                  </tr>
                </thead>
                <tbody>
                  {batches.map((batch) => (
                    <tr key={batch.id_batch}>
                      <td>
                        <strong>#{batch.id_batch}</strong>
                      </td>
                      <td>{batch.supplier?.name || "Sin proveedor"}</td>
                      <td>
                        {batch.remaining_quantity} / {batch.initial_quantity}
                      </td>
                      <td>
                        $
                        {Number(batch.unit_cost).toLocaleString("es-MX", {
                          minimumFractionDigits: 2,
                        })}
                      </td>
                      <td>{batch.ubication || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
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
