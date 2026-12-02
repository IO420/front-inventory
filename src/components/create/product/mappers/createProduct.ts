import type { CreateProductPayload, ProductFormData } from "@/types/product";

export function mapProductFormToPayload(
  formData: ProductFormData,
  idBranch?: number,
): CreateProductPayload {
  const trimmedSku = formData.sku.trim();
  const trimmedDescription = formData.description.trim();
  const trimmedSalePrice = formData.salePrice.trim();

  const basePayload: CreateProductPayload = {
    id_product_type: Number(formData.productType),
    id_unit: Number(formData.unit),
    name: formData.name.trim(),
    brand: formData.brand.trim(),
    active: formData.active,
    ...(trimmedSku ? { barcode: trimmedSku } : {}),
    ...(trimmedDescription ? { description: trimmedDescription } : {}),
    addToInventory: formData.addToInventory,
  };

  if (!formData.addToInventory) {
    return basePayload;
  }

  return {
    ...basePayload,
    ...(idBranch ? { id_branch: idBranch } : {}),
    quantity: Number(formData.quantity),
    min_stock: Number(formData.minStock),
    purchaseCost: Number(formData.purchaseCost),
    salePrice: trimmedSalePrice !== "" ? Number(trimmedSalePrice) : null,
    location: formData.location.trim() || null,
    supplierId:
      !formData.showNewSupplier && formData.selectedSupplier
        ? Number(formData.selectedSupplier.id)
        : null,
    newSupplier: formData.showNewSupplier
      ? {
          ...formData.supplier,
          name: formData.supplier.name.trim(),
          phone: formData.supplier.phone.trim(),
          address: formData.supplier.address.trim(),
          email: formData.supplier.email.trim(),
        }
      : null,
  };
}

export function mapProductImageToFormData(image: File): FormData {
  const imgFormData = new FormData();
  imgFormData.append("image", image);
  return imgFormData;
}
//IO