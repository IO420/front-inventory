"use client";

import { useMemo } from "react";
import { InventoryFormState } from "@/types/inventory";
import styles from "../InventoryEntryCard.module.css";

interface CommercialInfoStepProps {
  data: InventoryFormState;
  onChange: (fields: Partial<InventoryFormState>) => void;
  disabled?: boolean;
}

export default function CommercialInfoStep({
  data,
  onChange,
  disabled,
}: CommercialInfoStepProps) {
  const totalCost = useMemo(() => {
    const qty = Number(data.quantity);
    const cost = Number(data.purchaseCost);
    if (
      data.quantity.trim() !== "" &&
      data.purchaseCost.trim() !== "" &&
      qty > 0 &&
      cost >= 0
    ) {
      return qty * cost;
    }
    return 0;
  }, [data.quantity, data.purchaseCost]);

  return (
    <div className={styles.grid}>
      <div className={styles.field}>
        <label htmlFor="purchaseCost">
          Costo de compra por unidad <span>*</span>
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
            min="0"
            step="0.01"
            value={data.salePrice}
            onChange={(e) => onChange({ salePrice: e.target.value })}
            placeholder="0.00"
            disabled={disabled}
          />
          <span className={styles.currency}>MXN</span>
        </div>
      </div>

      <div className={`${styles.costSummary} ${styles.fullWidth}`}>
        <span>Costo total de esta entrada</span>
        <strong>
          {totalCost.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN",
          })}
        </strong>
        <small>Cantidad × costo de compra por unidad.</small>
      </div>
    </div>
  );
}
//IO