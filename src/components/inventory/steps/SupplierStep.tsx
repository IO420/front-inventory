"use client";

import { InventoryFormState } from "@/types/inventory";
import SupplierSelector from "@/components/suppliers/SupplierSelector";
import styles from "../InventoryEntryCard.module.css";

interface SupplierStepProps {
  data: InventoryFormState;
  onChange: (fields: Partial<InventoryFormState>) => void;
  disabled?: boolean;
}

export default function SupplierStep({
  data,
  onChange,
  disabled,
}: SupplierStepProps) {
  if (data.showNewSupplier) {
    return (
      <SupplierSelector
        data={data}
        onChange={onChange}
        styles={styles}
        required={false}
        disabled={disabled}
      />
    );
  }

  return (
    <div className={styles.grid}>
      <SupplierSelector
        data={data}
        onChange={onChange}
        styles={styles}
        required={false}
        disabled={disabled}
      />
    </div>
  );
}
//IO
