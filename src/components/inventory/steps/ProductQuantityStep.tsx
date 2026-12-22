"use client";

import { useCallback } from "react";
import { apiServerRequest } from "@/actions/private/apiConfig/config";
import { envConfig } from "@/actions/envConfig";
import { extractRows } from "@/utils/utils";
import { InventoryFormState } from "@/types/inventory";
import SearchSelect, {
  SearchOption,
} from "../../inputs/searchSelect/searchSelect";
import styles from "../InventoryEntryCard.module.css";
import SmoothImage from "@/components/Table/Grid/TableBody/Cell/SmoothImage";

interface ProductQuantityStepProps {
  data: InventoryFormState;
  onChange: (fields: Partial<InventoryFormState>) => void;
  disabled?: boolean;
}

export default function ProductQuantityStep({
  data,
  onChange,
  disabled,
}: ProductQuantityStepProps) {
  const searchProducts = useCallback(
    async (query: string): Promise<SearchOption[]> => {
      const response = await apiServerRequest(
        `${envConfig.apiUrl}/products/search/${encodeURIComponent(query)}`,
      );

      const rows = extractRows<Record<string, unknown>>(response.data);

      return rows.map((product) => {
        const id = product.id_product ?? product.id;
        const name = String(product.name ?? "");
        const sku = String(product.barcode ?? product.sku ?? "");
        const brand = String(product.brand ?? "");

        return {
          id: String(id),
          label: name,
          description: [sku ? `SKU: ${sku}` : "", brand]
            .filter(Boolean)
            .join(" · "),
          image: product.image ? String(product.image) : null,
        };
      });
    },
    [],
  );

  return (
    <div className={styles.grid}>
      <div className={`${styles.field} ${styles.fullWidth}`}>
        <SearchSelect
          label="Producto existente *"
          placeholder="Escribe el nombre o su categoria..."
          value={data.selectedProduct}
          onChange={(option) => onChange({ selectedProduct: option })}
          onSearch={searchProducts}
          minChars={2}
          disabled={disabled}
        />
      </div>

      {data.selectedProduct && (
        <div className={`${styles.productSummary} ${styles.fullWidth}`}>
          <div
            className={styles.productMark}
            style={{ position: "relative", overflow: "hidden", flexShrink: 0 }}
          >
            {data.selectedProduct.image ? (
              <SmoothImage
                src={data.selectedProduct.image}
                alt={data.selectedProduct.label}
              />
            ) : (
              data.selectedProduct.label.charAt(0).toUpperCase()
            )}
          </div>
          <div>
            <strong>{data.selectedProduct.label}</strong>
            {data.selectedProduct.description && (
              <span>{data.selectedProduct.description}</span>
            )}
          </div>
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor="quantity">
          Cantidad de entrada <span>*</span>
        </label>
        <input
          id="quantity"
          type="number"
          min="1"
          step="1"
          value={data.quantity}
          onChange={(e) => onChange({ quantity: e.target.value })}
          placeholder="Ej. 50"
          disabled={disabled}
        />
        <small>Unidades que ingresarán al inventario.</small>
      </div>

      <div className={styles.field}>
        <label htmlFor="minStock">Stock mínimo</label>
        <input
          id="minStock"
          type="number"
          min="0"
          step="1"
          value={data.minStock}
          onChange={(e) => onChange({ minStock: e.target.value })}
          placeholder="Ej. 5"
          disabled={disabled}
        />
        <small>Nivel mínimo antes de alertar resurtido (opcional).</small>
      </div>
    </div>
  );
}
//IO