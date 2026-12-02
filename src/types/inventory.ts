import { SearchOption } from "@/components/searchSelect/searchSelect";
import { createInitialSupplier, NewSupplier } from "./supplier";

export interface InventoryFormState {
  selectedProduct: SearchOption | null;
  quantity: string;
  purchaseCost: string;
  salePrice: string;
  selectedSupplier: SearchOption | null;
  showNewSupplier: boolean;
  supplier: NewSupplier;
}

export const INITIAL_INVENTORY_FORM: InventoryFormState = {
  selectedProduct: null,
  quantity: "",
  purchaseCost: "",
  salePrice: "",
  selectedSupplier: null,
  showNewSupplier: false,
  supplier: createInitialSupplier(),
};

export interface InventoryEntryData {
  productId: number;
  quantity: number;
  purchaseCost: number;
  salePrice: number | null;
  supplierId: number | null;
  newSupplier: NewSupplier | null;
}