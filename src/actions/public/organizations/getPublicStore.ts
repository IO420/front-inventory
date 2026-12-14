"use server";

import { PublicStoreData } from "@/types/store";
import { apiPublicRequest, ApiResponse } from "../private/apiConfig/config";


export async function getPublicStoreBySlugAction(
  slug: string,
): Promise<ApiResponse<PublicStoreData>> {
  const sanitizedSlug = encodeURIComponent(slug.trim().toLowerCase());

  return apiPublicRequest<PublicStoreData>(`/organizations/public/${sanitizedSlug}`, {
    method: "GET",
  });
}
