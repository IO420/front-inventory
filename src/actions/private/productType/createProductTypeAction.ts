'use server';

import { ApiResponse, apiServerRequest } from '@/actions/private/apiConfig/config';
import { ProductType } from '@/types/product';
import { revalidatePath } from 'next/cache';

export interface CreateProductTypePayload {
  name: string;
}

export async function createProductTypeAction(
  payload: CreateProductTypePayload,
): Promise<ApiResponse<ProductType>> {
  const response = await apiServerRequest<ProductType>(
    '/product-types',
    {
      method: 'POST',
      data: payload,
    },
  );

  if (response.success) {
    revalidatePath('/create/productType');
    revalidatePath('/create/products');
  }

  return response;
}