import { Column } from "@/components/Table/Grid/interfaceTable";
import type { InventoryBatchDetail } from "@/types/product";

export interface BatchTableRow extends InventoryBatchDetail {
  supplier_name: string;
  stock_summary: string;
}

export const batchColumns: Column<BatchTableRow>[] = [
  {
    key: "supplier_name",
    label: "Proveedor",
    align: "start",
    editable: false,
  },
  {
    key: "stock_summary",
    label: "Disp. / Inicial",
    align: "center",
    editable: false,
    width: "120px",
  },
  {
    key: "unit_cost",
    label: "Costo Unit.",
    align: "end",
    editable: true,
    width: "110px",
    type: "money",
  },
  {
    key: "ubication",
    label: "Ubicación",
    align: "center",
    editable: true,
    width: "120px",
  },
  {
    key: "received_at",
    label: "Fecha ingreso",
    align: "center",
    editable: false,
    width: "170px",
    type: "date",
  },
];