import type { SearchOption } from "@/components/searchSelect/searchSelect";
import { createInitialSupplier, NewSupplier } from "./supplier";

export interface Product {
  id_product: number;
  name: string;
  location: string;
  quantity: number;
  brand: string;
  price: number;
  sale: string;
  image: string;
}

export interface ExistingProduct {
  id: number;
  sku: string;
  name: string;
  brand: string;
}

export interface ProductType {
  id_product_type: number;
  name: string;
}

export interface ProductFormData {
  // step 1
  sku: string;
  name: string;
  productType: number | "";
  unit: number | "";
  description: string;
  brand: string;
  active: boolean;

  // step 2
  image: File | null;
  imageError: string;

  // step 3
  addToInventory: boolean;
  quantity: string;
  minStock: string;
  location: string;
  purchaseCost: string;
  salePrice: string;
  selectedSupplier: SearchOption | null;
  showNewSupplier: boolean;
  supplier: NewSupplier;
}

export const INITIAL_PRODUCT_FORM: ProductFormData = {
  sku: "",
  name: "",
  productType: "",
  unit: "",
  description: "",
  brand: "",
  active: true,
  image: null,
  imageError: "",
  addToInventory: false,
  quantity: "",
  minStock: "",
  location: "",
  purchaseCost: "",
  salePrice: "",
  selectedSupplier: null,
  showNewSupplier: false,
  supplier: createInitialSupplier(),
};

// --- Payloads API ---

export interface CreateProductPayload {
  id_product_type: number;
  id_unit: number;
  name: string;
  brand: string;
  active: boolean;
  barcode?: string | null;
  description?: string | null;
  addToInventory?: boolean;
  id_branch?: number;
  quantity?: number;
  min_stock?: number;
  purchaseCost?: number;
  salePrice?: number | null;
  location?: string | null;
  supplierId?: number | null;
  newSupplier?: (Omit<NewSupplier, "active"> & { active?: boolean }) | null;
}
