"use server";

import { Product } from "@/types/product";
import { ApiResponse, apiServerRequest } from "../apiConfig/config";

export async function getLowStockProductsAction(): Promise<
  ApiResponse<Product[]>
> {
  return apiServerRequest<Product[]>("/inventory/low-stock/products", {
    method: "GET",
  });
}