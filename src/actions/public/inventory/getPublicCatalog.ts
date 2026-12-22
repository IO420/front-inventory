"use server";

import { ApiResponse } from "@/actions/private/apiConfig/config";
import { PublicProduct } from "@/types/store";
import { apiPublicRequest } from "../apiConfig/config";

export async function getPublicCatalogAction(
  branchId: number = 1,
): Promise<ApiResponse<PublicProduct[]>> {
  return apiPublicRequest<PublicProduct[]>("/inventory/catalog", {
    method: "GET",
    params: { branchId },
  });
}
