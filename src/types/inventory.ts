import { SearchOption } from "@/components/inputs/searchSelect/searchSelect";
import { createInitialSupplier, NewSupplier } from "./supplier";

export interface InventoryFormState {
  selectedProduct: SearchOption | null;
  quantity: string;
  minStock: string;
  purchaseCost: string;
  salePrice: string;
  selectedSupplier: SearchOption | null;
  showNewSupplier: boolean;
  supplier: NewSupplier;
}

export const INITIAL_INVENTORY_FORM: InventoryFormState = {
  selectedProduct: null,
  quantity: "",
  minStock: "",
  purchaseCost: "",
  salePrice: "",
  selectedSupplier: null,
  showNewSupplier: false,
  supplier: createInitialSupplier(),
};

export interface InventoryEntryData {
  productId: number;
  branchId?: number;
  quantity: number;
  minimum_stock?: number;
  purchaseCost: number;
  salePrice: number | null;
  ubication?: string | null;
  supplierId: number | null;
  newSupplier: (Omit<NewSupplier, "active"> & { active?: boolean }) | null;
}
