import { cache } from "react";
import { apiServerRequest } from "@/actions/apiConfig/config";
import type { ProductDetailResponse } from "@/types/product";

export const getProductDetail = cache(async (id: number) => {
  return apiServerRequest<ProductDetailResponse>(`/inventory/${id}`);
});