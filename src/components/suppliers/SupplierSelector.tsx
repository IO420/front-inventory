"use client";

import { useCallback } from "react";
import { apiServerRequest } from "@/actions/private/apiConfig/config";
import { envConfig } from "@/actions/envConfig";
import SearchSelect, {
  SearchOption,
} from "@/components/inputs/searchSelect/searchSelect";
import { extractRows } from "@/utils/utils";
import { INITIAL_SUPPLIER, NewSupplier } from "@/types/supplier";

export interface SupplierSectionState {
  selectedSupplier: SearchOption | null;
  showNewSupplier: boolean;
  supplier: NewSupplier;
}

interface SupplierSelectorProps {
  data: SupplierSectionState;
  onChange: (fields: Partial<SupplierSectionState>) => void;
  styles: Record<string, string>;
  required?: boolean;
  disabled?: boolean;
}

export default function SupplierSelector({
  data,
  onChange,
  styles,
  required = false,
  disabled = false,
}: SupplierSelectorProps) {
  const searchSuppliers = useCallback(
    async (query: string): Promise<SearchOption[]> => {
      const response = await apiServerRequest(
        `${envConfig.apiUrl}/suppliers/search`,
        { params: { q: query, limit: 20 } },
      );

      const rows = extractRows<Record<string, unknown>>(response.data);

      return rows
        .filter((item) => item.active === true || item.active === 1)
        .map((item) => ({
          id: String(item.id_supplier ?? item.id),
          label: String(item.name ?? ""),
          description: item.phone ? `Tel. ${String(item.phone)}` : undefined,
        }));
    },
    [],
  );

  function updateSupplier<K extends keyof NewSupplier>(
    key: K,
    value: NewSupplier[K],
  ) {
    onChange({
      supplier: { ...data.supplier, [key]: value },
    });
  }

  function openNewSupplierForm() {
    onChange({ selectedSupplier: null, showNewSupplier: true });
  }

  function cancelNewSupplier() {
    onChange({ showNewSupplier: false, supplier: INITIAL_SUPPLIER });
  }

  if (!data.showNewSupplier) {
    return (
      <div className={`${styles.field} ${styles.fullWidth}`}>
        <SearchSelect
          label={required ? "Proveedor *" : "Proveedor (Opcional)"}
          placeholder={
            required
              ? "Escribe el nombre del proveedor..."
              : "Escribe el nombre del proveedor o deja vacío..."
          }
          value={data.selectedSupplier}
          onChange={(option) => onChange({ selectedSupplier: option })}
          onSearch={searchSuppliers}
          minChars={2}
          disabled={disabled}
        />

        {!required && (
          <small>
            Puedes finalizar el registro sin asociar un proveedor a esta
            entrada.
          </small>
        )}

        <button
          type="button"
          className={styles.addSupplierButton}
          onClick={openNewSupplierForm}
          disabled={disabled}
        >
          + Registrar nuevo proveedor
        </button>
      </div>
    );
  }

  return (
    <div className={styles.supplierPanel}>
      <div className={styles.supplierHeader}>
        <div>
          <h4>Nuevo proveedor</h4>
          <p>Registra los datos de contacto del proveedor.</p>
        </div>
        <span className={styles.newBadge}>NUEVO</span>
      </div>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="supplierName">
            Nombre o razón social <span>*</span>
          </label>
          <input
            id="supplierName"
            value={data.supplier.name}
            onChange={(e) => updateSupplier("name", e.target.value)}
            placeholder="Ej. Distribuidora Escolar"
            maxLength={150}
            disabled={disabled}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="supplierPhone">
            Teléfono <span>*</span>
          </label>
          <input
            id="supplierPhone"
            type="tel"
            value={data.supplier.phone}
            onChange={(e) => updateSupplier("phone", e.target.value)}
            placeholder="Ej. 5551234567"
            maxLength={30}
            disabled={disabled}
          />
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="supplierAddress">
            Dirección <span>*</span>
          </label>
          <input
            id="supplierAddress"
            value={data.supplier.address}
            onChange={(e) => updateSupplier("address", e.target.value)}
            placeholder="Calle, número, colonia, ciudad..."
            maxLength={250}
            disabled={disabled}
          />
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="supplierEmail">
            Correo electrónico <span>*</span>
          </label>
          <input
            id="supplierEmail"
            type="email"
            value={data.supplier.email}
            onChange={(e) => updateSupplier("email", e.target.value)}
            placeholder="proveedor@empresa.com"
            maxLength={254}
            disabled={disabled}
          />
        </div>

        <div className={`${styles.activeRow} ${styles.fullWidth}`}>
          <div>
            <strong>Proveedor activo</strong>
            <p>Puede utilizarse en futuras entradas de inventario.</p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={data.supplier.active}
            aria-label="Proveedor activo"
            className={`${styles.switch} ${
              data.supplier.active ? styles.switchOn : ""
            }`}
            onClick={() => updateSupplier("active", !data.supplier.active)}
            disabled={disabled}
          >
            <span />
          </button>
        </div>

        <div className={styles.fullWidth}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={cancelNewSupplier}
            disabled={disabled}
          >
            Cancelar registro de proveedor
          </button>
        </div>
      </div>
    </div>
  );
}
//IO
