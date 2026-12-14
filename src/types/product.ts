import type { SearchOption } from "@/components/inputs/searchSelect/searchSelect";
import { createInitialSupplier, NewSupplier } from "./supplier";

export interface Product {
  id_inventory: number;
  id_product: number;
  id_branch: number;
  sku: string | null;
  name: string;
  brand: string | null;
  location: string;
  quantity: number;
  minimum_stock: number;
  price: number;
  image: string | null;
  sale?: string;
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
  barcode:string;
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
  barcode: "",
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

export interface InventoryBatchDetail {
  id_batch: number;
  id_inventory: number;
  id_purchase_detail: number | null;
  id_supplier: number | null;
  ubication: string | null;
  initial_quantity: number;
  remaining_quantity: number;
  unit_cost: number;
  received_at: string;
  supplier?: {
    id_supplier: number;
    name: string;
    tax_id?: string | null;
    phone?: string;
    address?: string;
    email?: string;
    active?: boolean;
  } | null;
}

export interface ProductDetailResponse {
  id_inventory: number;
  id_branch: number;
  id_product: number;
  sku: string | null;
  minimum_stock: number;
  sale_price: number;
  ubication: string | null;
  active: boolean;
  updated_at: string;
  quantity: number;
  branch: {
    branchName: string;
  };
  product: {
    id_product: number;
    id_product_type: number;
    id_unit: number;
    name: string;
    barcode: string | null;
    image: string | null;
    description: string | null;
    brand: string | null;
    active: boolean;
    productType?: {
      id_product_type: number;
      name: string;
    };
    unit?: {
      id_unit: number;
      name: string;
      abbreviation?: string;
    };
  } | null;
  batches: InventoryBatchDetail[];
}
