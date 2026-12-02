import type { InventoryFormState } from "@/types/inventory";

export function validateProductQuantityStep(
  data: Pick<InventoryFormState, "selectedProduct" | "quantity">,
): string | null {
  if (!data.selectedProduct) {
    return "Busca y selecciona el producto que deseas ingresar.";
  }

  const qty = Number(data.quantity);
  if (!data.quantity.trim() || !Number.isSafeInteger(qty) || qty <= 0) {
    return "La cantidad debe ser un número entero mayor que cero.";
  }

  return null;
}
//IO