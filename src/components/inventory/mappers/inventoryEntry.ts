import type { InventoryEntryData, InventoryFormState } from "@/types/inventory";

export function mapInventoryFormToPayload(
  formData: InventoryFormState,
): InventoryEntryData {
  const trimmedSalePrice = formData.salePrice.trim();

  return {
    productId: Number(formData.selectedProduct!.id),
    quantity: Number(formData.quantity),
    purchaseCost: Number(formData.purchaseCost),
    salePrice: trimmedSalePrice !== "" ? Number(trimmedSalePrice) : null,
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
//IO