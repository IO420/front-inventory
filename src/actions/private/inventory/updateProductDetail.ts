"use server";

import { apiServerRequest } from "@/actions/private/apiConfig/config";

export interface UpdateProductDetailPayload {
  id_product: number;
  id_inventory: number;
  name: string;
  brand: string | null;
  sale_price: number;
  minimum_stock?: number;
  productTypes: Array<{ id_product_type?: number; name: string }>;
}

export async function updateProductDetailAction(
  payload: UpdateProductDetailPayload,
) {
  return await apiServerRequest("/inventory/product-detail", {
    method: "PATCH",
    data: payload,
  });
}
