import type { InventoryFormState } from "@/types/inventory";

export function validateCommercialInfoStep(
  data: Pick<InventoryFormState, "purchaseCost" | "salePrice">,
): string | null {
  const cost = Number(data.purchaseCost);

  if (data.purchaseCost.trim() === "" || !Number.isFinite(cost) || cost < 0) {
    return "Ingresa un costo de compra válido.";
  }

  if (data.salePrice.trim() !== "") {
    const price = Number(data.salePrice);
    if (!Number.isFinite(price) || price < 0) {
      return "Ingresa un precio de venta válido.";
    }
  }

  return null;
}
//IO