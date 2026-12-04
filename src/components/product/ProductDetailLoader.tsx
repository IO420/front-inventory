// src/components/product/ProductDetailLoader.tsx
import { apiServerRequest } from "@/actions/apiConfig/config";
import ProductDetailView from "./ProductDetailView";
import type { ProductDetailResponse } from "@/types/product";

interface ProductDetailLoaderProps {
  params: Promise<{ id: string }>;
  isModal: boolean;
}

export default async function ProductDetailLoader({
  params,
  isModal,
}: ProductDetailLoaderProps) {
  const resolvedParams = await params;
  const id = Number(resolvedParams?.id);

  if (!id || Number.isNaN(id)) {
    return isModal ? null : <p>ID de producto inválido</p>;
  }

  const response = await apiServerRequest<ProductDetailResponse>(
    `/inventory/${id}`,
  );

  if (!response.success || !response.data) {
    return isModal ? null : <p>Producto no encontrado</p>;
  }

  return <ProductDetailView detail={response.data} isModal={isModal} />;
}