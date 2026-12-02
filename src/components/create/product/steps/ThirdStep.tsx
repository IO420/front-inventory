"use client";

import { useMemo } from "react";
import styles from "../createProduct.module.css";
import { ProductFormData } from "@/types/product";
import SupplierSelector from "@/components/suppliers/SupplierSelector";

interface ThirdStepProps {
  data: ProductFormData;
  onChange: (fields: Partial<ProductFormData>) => void;
  disabled?: boolean;
}

export default function ThirdStep({ data, onChange, disabled }: ThirdStepProps) {
  const totalCost = useMemo(() => {
    const qty = Number(data.quantity);
    const cost = Number(data.purchaseCost);
    if (
      data.addToInventory &&
      data.quantity.trim() !== "" &&
      data.purchaseCost.trim() !== "" &&
      qty > 0 &&
      cost >= 0
    ) {
      return qty * cost;
    }
    return 0;
  }, [data.addToInventory, data.quantity, data.purchaseCost]);

  return (
    <>
      <div className={styles.grid}>
        <div className={`${styles.activeRow} ${styles.fullWidth}`}>
          <div>
            <strong>Registrar entrada inicial al inventario</strong>
            <p>
              Activa esta opción para capturar cantidad, precios y proveedor de una vez.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={data.addToInventory}
            aria-label="Registrar entrada inicial al inventario"
            className={`${styles.switch} ${data.addToInventory ? styles.switchOn : ""}`}
            onClick={() => onChange({ addToInventory: !data.addToInventory })}
            disabled={disabled}
          >
            <span />
          </button>
        </div>

        {data.addToInventory && (
          <>
            <div className={styles.field}>
              <label htmlFor="quantity">
                Cantidad inicial <span>*</span>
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
              <small>Debe ser mayor a 0.</small>
            </div>

            <div className={styles.field}>
              <label htmlFor="minStock">
                Stock mínimo <span>*</span>
              </label>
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
              <small>Nivel mínimo antes de alertar resurtido.</small>
            </div>

            <div className={styles.field}>
              <label htmlFor="purchaseCost">
                Precio de compra por unidad <span>*</span>
              </label>
              <div className={styles.moneyInput}>
                <span>$</span>
                <input
                  id="purchaseCost"
                  type="number"
                  min="0"
                  step="0.01"
                  value={data.purchaseCost}
                  onChange={(e) => onChange({ purchaseCost: e.target.value })}
                  placeholder="0.00"
                  disabled={disabled}
                />
                <span className={styles.currency}>MXN</span>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="salePrice">
                Precio de venta por unidad <span>*</span>
              </label>
              <div className={styles.moneyInput}>
                <span>$</span>
                <input
                  id="salePrice"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={data.salePrice}
                  onChange={(e) => onChange({ salePrice: e.target.value })}
                  placeholder="0.00"
                  disabled={disabled}
                />
                <span className={styles.currency}>MXN</span>
              </div>
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="location">Ubicación en almacén</label>
              <input
                id="location"
                type="text"
                value={data.location}
                onChange={(e) => onChange({ location: e.target.value })}
                placeholder="Ej. Pasillo A, Estante 2"
                maxLength={150}
                disabled={disabled}
              />
              <small>Opcional.</small>
            </div>

            <div className={`${styles.costSummary} ${styles.fullWidth}`}>
              <span>Costo total de esta entrada</span>
              <strong>
                {totalCost.toLocaleString("es-MX", {
                  style: "currency",
                  currency: "MXN",
                })}
              </strong>
              <small>Cantidad × precio de compra por unidad.</small>
            </div>

            {!data.showNewSupplier && (
              <SupplierSelector
                data={data}
                onChange={onChange}
                styles={styles}
                required={false}
                disabled={disabled}
              />
            )}
          </>
        )}
      </div>

      {data.addToInventory && data.showNewSupplier && (
        <SupplierSelector
          data={data}
          onChange={onChange}
          styles={styles}
          required={false}
          disabled={disabled}
        />
      )}
    </>
  );
}
//IO