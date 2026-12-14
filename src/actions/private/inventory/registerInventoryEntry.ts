"use server";

import { apiServerRequest } from "@/actions/private/apiConfig/config";
import { envConfig } from "@/actions/envConfig";
import { InventoryEntryData } from "@/types/inventory";

export async function registerInventoryEntryAction(data: InventoryEntryData) {
  try {
    const response = await apiServerRequest(`${envConfig.apiUrl}/inventory/entry`, {
      method: "POST",
      data,
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      status: error?.response?.status ?? 500,
      error:
        error?.response?.data?.message ||
        "No se pudo registrar la entrada al inventario.",
    };
  }
}