"use server";

import { ApiResponse } from "@/actions/private/apiConfig/config";
import { PublicStoreData } from "@/types/store";
import { apiPublicRequest } from "../apiConfig/config";

export async function getPublicStoreBySlugAction(
  slug: string,
): Promise<ApiResponse<PublicStoreData>> {
  const sanitizedSlug = encodeURIComponent(slug.trim().toLowerCase());

  return apiPublicRequest<PublicStoreData>(
    `/organizations/public/${sanitizedSlug}`,
    {
      method: "GET",
    },
  );
}
