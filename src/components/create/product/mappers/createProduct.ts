import type { CreateProductPayload, ProductFormData } from "@/types/product";
import type { InventoryEntryData } from "@/types/inventory";

export function mapProductFormToPayload(
  formData: ProductFormData,
): CreateProductPayload {
  const trimmedSku = formData.sku.trim();
  const trimmedDescription = formData.description.trim();

  return {
    id_product_type: Number(formData.productType),
    id_unit: Number(formData.unit),
    name: formData.name.trim(),
    brand: formData.brand.trim(),
    active: formData.active,
    ...(trimmedSku ? { barcode: trimmedSku } : {}),
    ...(trimmedDescription ? { description: trimmedDescription } : {}),
  };
}

export function mapProductFormToInventoryEntry(
  formData: ProductFormData,
  productId: number,
  idBranch?: number,
): InventoryEntryData {
  const purchaseCents = Math.round(Number(formData.purchaseCost || 0) * 100);
  const saleCents = Math.round(Number(formData.salePrice || 0) * 100);

  return {
    productId,
    ...(idBranch ? { branchId: idBranch } : {}),
    quantity: Number(formData.quantity),
    minimum_stock: Number(formData.minStock || 0),
    purchaseCost: purchaseCents,
    salePrice: saleCents,
    ubication: formData.location.trim() || null,
    supplierId:
      !formData.showNewSupplier && formData.selectedSupplier
        ? Number(formData.selectedSupplier.id)
        : null,
    newSupplier: formData.showNewSupplier
      ? {
          name: formData.supplier.name.trim(),
          phone: formData.supplier.phone.trim(),
          address: formData.supplier.address.trim(),
          email: formData.supplier.email.trim(),
          active: formData.supplier.active ?? true,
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