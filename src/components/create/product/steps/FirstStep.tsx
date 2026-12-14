"use client";

import { ProductFormData } from "@/types/product";
import styles from "../createProduct.module.css";
import Select from "@/components/inputs/Select";

interface FirstStepProps {
  data: ProductFormData;
  onChange: (fields: Partial<ProductFormData>) => void;
  disabled?: boolean;
}

export default function FirstStep({
  data,
  onChange,
  disabled,
}: FirstStepProps) {
  return (
    <div className={styles.grid}>
      <div className={styles.field}>
        <label htmlFor="name">
          Nombre del producto <span>*</span>
        </label>
        <input
          id="name"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="Ej. Aparato digestivo"
          maxLength={255}
          disabled={disabled}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="brand">
          Marca <span>*</span>
        </label>
        <input
          id="brand"
          value={data.brand}
          onChange={(e) => onChange({ brand: e.target.value })}
          placeholder="Ej. Trillas"
          maxLength={255}
          disabled={disabled}
        />
      </div>

      <Select
        onSearch={(id) => onChange({ productType: id })}
        placeHolder="producto"
        title="Tipo de producto"
        url="/product-types"
        idKey="id_product_type"
      />

      <Select
        onSearch={(id) => onChange({ unit: id })}
        placeHolder="unidad"
        title="Unidad de medida"
        url="/units"
        idKey="id_unit"
      />

      <div className={styles.field}>
        <label htmlFor="sku">Codigo de Barras</label>
        <input
          id="sku"
          value={data.barcode}
          onChange={(e) => onChange({ barcode: e.target.value })}
          placeholder="Ej. MON-0001"
          maxLength={100}
          disabled={disabled}
        />
        <small>Opcional. Código único de identificación.</small>
      </div>

      <div className={styles.activeRow}>
        <div>
          <strong>Producto activo</strong>
          <p>Disponible para ventas y movimientos.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={data.active}
          aria-label="Producto activo"
          className={`${styles.switch} ${data.active ? styles.switchOn : ""}`}
          onClick={() => onChange({ active: !data.active })}
          disabled={disabled}
        >
          <span />
        </button>
      </div>

      <div className={`${styles.field} ${styles.fullWidth}`}>
        <label htmlFor="description">Descripción</label>
        <textarea
          id="description"
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Describe las características del producto..."
          rows={3}
          maxLength={255}
          disabled={disabled}
        />
        <small className={styles.counter}>
          {data.description.length}/255 caracteres
        </small>
      </div>
    </div>
  );
}
//IO
