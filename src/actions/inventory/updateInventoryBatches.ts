"use server";

import { apiServerRequest } from "@/actions/apiConfig/config";

export interface UpdateBatchPayload {
  id_batch: number;
  unit_cost?: number;
  ubication?: string | null;
}

export async function updateInventoryBatchesAction(
  batches: UpdateBatchPayload[],
) {
  return apiServerRequest("/inventory/batches", {
    method: "PATCH",
    data: { batches },
  });
}