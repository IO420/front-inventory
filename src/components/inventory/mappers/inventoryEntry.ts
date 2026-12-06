import type { InventoryEntryData, InventoryFormState } from "@/types/inventory";

export function mapInventoryFormToPayload(
  formData: InventoryFormState,
): InventoryEntryData {
  const trimmedSalePrice = formData.salePrice.trim();
  const trimmedMinStock = formData.minStock.trim();

  return {
    productId: Number(formData.selectedProduct!.id),
    quantity: Number(formData.quantity),
    ...(trimmedMinStock !== "" && {
      minimum_stock: Number(trimmedMinStock),
    }),
    purchaseCost: Math.round(Number(formData.purchaseCost || 0) * 100),
    salePrice:
      trimmedSalePrice !== ""
        ? Math.round(Number(trimmedSalePrice) * 100)
        : null,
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
