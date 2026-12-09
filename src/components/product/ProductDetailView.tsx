"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProductDetailResponse, ProductType } from "@/types/product";
import styles from "./productDetail.module.css";
import Image from "next/image";
import DataGrid from "@/components/Table/Grid/Table";
import { batchColumns, BatchTableRow } from "./batchColumns";
import {
  updateInventoryBatchesAction,
  UpdateBatchPayload,
} from "@/actions/inventory/updateInventoryBatches";
import { updateProductDetailAction } from "@/actions/inventory/updateProductDetail";

interface ProductDetailViewProps {
  detail: ProductDetailResponse;
  isModal: boolean;
  availableProductTypes?: ProductType[];
}

export default function ProductDetailView({
  detail,
  isModal,
  availableProductTypes = [],
}: ProductDetailViewProps) {
  const router = useRouter();
  const { product, batches } = detail;

  // Estados para edición de lotes
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [imgError, setImgError] = useState(false);

  // Extraer tipos iniciales (soporta tanto arreglo productTypes como productType único)
  const initialTypes = useMemo(() => {
    const rawList = (product as any)?.productTypes as ProductType[] | undefined;
    if (Array.isArray(rawList) && rawList.length > 0) {
      return rawList.map((t) => t.name);
    }
    if (product?.productType?.name) {
      return [product.productType.name];
    }
    return [];
  }, [product]);

  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [name, setName] = useState(product?.name || "");
  const [brand, setBrand] = useState(product?.brand || "");
  const [salePrice, setSalePrice] = useState(
    String(Number(detail?.sale_price ?? 0) / 100),
  );
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialTypes);
  const [typeInput, setTypeInput] = useState("");
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [productError, setProductError] = useState<string | null>(null);
  const [productSuccess, setProductSuccess] = useState(false);

  const [minimumStock, setMinimumStock] = useState(
    String(detail?.minimum_stock ?? 0),
  );

  useEffect(() => {
    setName(product?.name || "");
    setBrand(product?.brand || "");
    setSalePrice(String(Number(detail?.sale_price ?? 0) / 100));
    setMinimumStock(String(detail?.minimum_stock ?? 0));
    setSelectedTypes(initialTypes);
    setImgError(false);
  }, [
    product?.name,
    product?.brand,
    product?.image,
    detail?.sale_price,
    detail?.minimum_stock,
    initialTypes,
  ]);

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
      if (e.key === "Escape") {
        if (isEditingProduct) {
          setIsEditingProduct(false);
        } else {
          handleClose();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModal, isEditingProduct]);

  const handleAddType = (rawValue: string) => {
    const clean = rawValue.trim();
    if (!clean) return;

    const alreadyExists = selectedTypes.some(
      (t) => t.toLowerCase() === clean.toLowerCase(),
    );
    if (!alreadyExists) {
      setSelectedTypes((prev) => [...prev, clean]);
    }
    setTypeInput("");
  };

  const handleRemoveType = (typeToRemove: string) => {
    setSelectedTypes((prev) => prev.filter((t) => t !== typeToRemove));
  };

  const handleCancelProductEdit = () => {
    setName(product?.name || "");
    setBrand(product?.brand || "");
    setSalePrice(String(Number(detail?.sale_price ?? 0) / 100));
    setMinimumStock(String(detail?.minimum_stock ?? 0));
    setSelectedTypes(initialTypes);
    setTypeInput("");
    setProductError(null);
    setIsEditingProduct(false);
  };

  const handleSaveProductInfo = async () => {
    setProductError(null);
    setProductSuccess(false);

    const trimmedName = name.trim();
    const trimmedBrand = brand.trim();
    const numericPrice = Number(salePrice);
    const numericMinStock = Number(minimumStock);

    if (!trimmedName) {
      setProductError("El nombre del producto no puede estar vacío.");
      return;
    }

    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setProductError("Ingresa un precio de venta válido.");
      return;
    }

    if (
      minimumStock.trim() === "" ||
      Number.isNaN(numericMinStock) ||
      numericMinStock < 0 ||
      !Number.isInteger(numericMinStock)
    ) {
      setProductError(
        "El mínimo requerido debe ser un número entero mayor o igual a 0.",
      );
      return;
    }

    setIsSavingProduct(true);

    try {
      const finalTypes = [...selectedTypes];
      const pendingType = typeInput.trim();
      if (
        pendingType &&
        !finalTypes.some((t) => t.toLowerCase() === pendingType.toLowerCase())
      ) {
        finalTypes.push(pendingType);
        setSelectedTypes(finalTypes);
        setTypeInput("");
      }

      const productTypesPayload = finalTypes.map((typeName) => {
        const match = availableProductTypes.find(
          (opt) => opt.name.toLowerCase() === typeName.toLowerCase(),
        );
        return match?.id_product_type
          ? { id_product_type: match.id_product_type, name: match.name }
          : { name: typeName };
      });

      const result = await updateProductDetailAction({
        id_product: detail.id_product,
        id_inventory: detail.id_inventory,
        name: trimmedName,
        brand: trimmedBrand || null,
        sale_price: Math.round(numericPrice * 100),
        minimum_stock: numericMinStock,
        productTypes: productTypesPayload,
      });

      if (!result.success) {
        if (result.status === 401) {
          router.push("/login");
          return;
        }
        setProductError(
          Array.isArray(result.error)
            ? result.error.join(", ")
            : result.error || "No se pudo actualizar el producto.",
        );
        return;
      }

      setIsEditingProduct(false);
      setProductSuccess(true);
      router.refresh();
    } catch {
      setProductError("Ocurrió un error inesperado al guardar.");
    } finally {
      setIsSavingProduct(false);
    }
  };

  // --- Lógica existente de lotes ---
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

  const isLowStock = detail.quantity <= Number(minimumStock);

  const imageSrc = product.image ? String(product.image).trim() : "";
  const fallbackText = String(name || product.name || "").trim();
  const initial = fallbackText ? fallbackText.charAt(0).toUpperCase() : "?";

  const filteredSuggestions = availableProductTypes.filter(
    (opt) =>
      !selectedTypes.some((s) => s.toLowerCase() === opt.name.toLowerCase()) &&
      opt.name.toLowerCase().includes(typeInput.toLowerCase()),
  );

  const cardContent = (
    <article className={styles.card} onClick={(e) => e.stopPropagation()}>
      <div className={styles.topActions}>
        {!isEditingProduct ? (
          <button
            type="button"
            className={styles.iconActionButton}
            onClick={() => {
              setProductSuccess(false);
              setIsEditingProduct(true);
            }}
            aria-label="Editar producto"
            title="Editar producto"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
              <path d="m15 5 4 4" />
            </svg>
          </button>
        ) : (
          <>
            <button
              type="button"
              className={styles.iconActionButton}
              onClick={handleCancelProductEdit}
              disabled={isSavingProduct}
              aria-label="Cancelar edición"
              title="Cancelar"
            >
              ✕
            </button>
            <button
              type="button"
              className={`${styles.iconActionButton} ${styles.iconActionPrimary}`}
              onClick={handleSaveProductInfo}
              disabled={isSavingProduct}
              aria-label="Guardar cambios"
              title="Guardar"
            >
              {isSavingProduct ? "…" : "✓"}
            </button>
          </>
        )}

        {!isEditingProduct && (
          <button
            type="button"
            className={styles.iconActionButton}
            onClick={handleClose}
            aria-label="Cerrar"
            title="Cerrar"
          >
            ✕
          </button>
        )}
      </div>

      <header className={styles.header}>
        <div
          className={styles.productImageWrapper}
          style={
            !imageSrc || imgError
              ? {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }
              : undefined
          }
        >
          {imageSrc && !imgError ? (
            <Image
              src={imageSrc}
              alt={fallbackText || "Producto"}
              fill
              sizes="88px"
              className={styles.productImage}
              onError={() => setImgError(true)}
            />
          ) : (
            <span
              className={styles.imgFallback}
              style={{
                fontSize: "24px",
                fontWeight: 700,
                lineHeight: 1,
                userSelect: "none",
              }}
            >
              {initial}
            </span>
          )}
        </div>

        <div className={styles.headerInfo} style={{ flex: 1 }}>
          <div className={styles.badgeRow}>
            {isEditingProduct ? (
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="Marca"
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  padding: "4px 8px",
                  borderRadius: "6px",
                  border: "1px solid #94a3b8",
                  color: "#0f172a",
                  width: "130px",
                  maxWidth: "100%",
                }}
              />
            ) : (
              brand && <span className={styles.brandBadge}>{brand}</span>
            )}

            {detail.sku && (
              <span className={styles.skuText}>SKU: {detail.sku}</span>
            )}
            {product.barcode && (
              <span className={styles.skuText}>• Cód: {product.barcode}</span>
            )}
          </div>

          {isEditingProduct ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre del producto"
              style={{
                width: "100%",
                fontSize: "18px",
                fontWeight: 700,
                padding: "6px 10px",
                marginTop: "6px",
                borderRadius: "8px",
                border: "1px solid #94a3b8",
                color: "#0f172a",
              }}
            />
          ) : (
            <h2>{name}</h2>
          )}

          {product.description && (
            <p className={styles.description}>{product.description}</p>
          )}

          {/* Múltiples Product Types */}
          <div
            className={styles.badgeRow}
            style={{ marginTop: "8px", flexWrap: "wrap", gap: "6px" }}
          >
            {selectedTypes.map((typeName) => (
              <span
                key={typeName}
                className={styles.brandBadge}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                {typeName}
                {isEditingProduct && (
                  <button
                    type="button"
                    onClick={() => handleRemoveType(typeName)}
                    aria-label={`Quitar ${typeName}`}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "inherit",
                      cursor: "pointer",
                      fontWeight: 700,
                      padding: 0,
                      lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}

            {isEditingProduct && (
              <div
                style={{
                  position: "relative",
                  minWidth: "160px",
                  flex: "1 1 160px",
                }}
              >
                <input
                  type="text"
                  value={typeInput}
                  onChange={(e) => setTypeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddType(typeInput);
                    }
                  }}
                  placeholder="+ Agregar tipo (Enter)"
                  list="product-type-options"
                  style={{
                    fontSize: "12px",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    border: "1px dashed #64748b",
                    width: "100%",
                  }}
                />
                {filteredSuggestions.length > 0 && (
                  <datalist id="product-type-options">
                    {filteredSuggestions.map((opt) => (
                      <option key={opt.name} value={opt.name} />
                    ))}
                  </datalist>
                )}
              </div>
            )}
          </div>

          {productError && (
            <p style={{ color: "#b52e36", fontSize: "12px", marginTop: "6px" }}>
              {productError}
            </p>
          )}
          {productSuccess && (
            <p style={{ color: "#15803d", fontSize: "12px", marginTop: "6px" }}>
              Datos del producto actualizados.
            </p>
          )}
        </div>
      </header>

      <div className={styles.body}>
        <div className={styles.metricsGrid}>
          {/* Precio de venta editable */}
          <div className={`${styles.metricBox} ${styles.metricBoxHighlight}`}>
            <span>Precio de venta</span>
            {isEditingProduct ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  margin: "4px 0",
                }}
              >
                <strong>$</strong>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={salePrice}
                  onChange={(e) => setSalePrice(e.target.value)}
                  style={{
                    width: "100%",
                    fontSize: "18px",
                    fontWeight: 700,
                    padding: "4px 8px",
                    borderRadius: "6px",
                    border: "1px solid #94a3b8",
                  }}
                />
              </div>
            ) : (
              <strong>
                $
                {Number(salePrice).toLocaleString("es-MX", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </strong>
            )}
            <small>MXN por unidad</small>
          </div>

          <div className={styles.metricBox}>
            <span>Stock disponible</span>
            <strong className={isLowStock ? styles.lowStock : undefined}>
              {detail.quantity} {product.unit?.name}
            </strong>
            {isEditingProduct ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "4px",
                }}
              >
                <small>Mínimo:</small>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={minimumStock}
                  onChange={(e) => setMinimumStock(e.target.value)}
                  style={{
                    width: "70px",
                    fontSize: "12px",
                    fontWeight: 600,
                    padding: "2px 6px",
                    borderRadius: "6px",
                    border: "1px solid #94a3b8",
                  }}
                />
              </div>
            ) : (
              <small>Mínimo requerido: {minimumStock}</small>
            )}
          </div>

          <div className={styles.metricBox}>
            <span>Ubicación general</span>
            <strong>{detail.ubication || "N/A"}</strong>
            <small>En {detail.branch.branchName}</small>
          </div>
        </div>

        <div>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionBadge}>{batches.length}</span>
            <div>
              <h3>Lotes registrados en sucursal</h3>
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
