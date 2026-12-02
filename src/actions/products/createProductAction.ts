"use server";

import { ApiResponse, apiServerRequest } from "@/actions/apiConfig/config";
import { envConfig } from "@/actions/config";
import { CreateProductPayload } from "@/types/product";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function createProductAction(
  payload: CreateProductPayload,
): Promise<ApiResponse> {
  const response = await apiServerRequest("/products", {
    method: "POST",
    data: payload,
  });

  if (response.success) {
    revalidatePath("/products");
    revalidatePath("/create/products");
  }

  return response;
}

export async function uploadProductImageAction(
  productId: number,
  formData: FormData,
): Promise<ApiResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;

  const res = await fetch(`${envConfig.apiUrl}/products/${productId}/image`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    return {
      success: false,
      status: res.status,
      error:
        data?.message || "El producto se creó, pero falló la subida de imagen.",
    };
  }

  revalidatePath("/products");
  return {
    success: true,
    status: res.status,
    data,
  };
}
