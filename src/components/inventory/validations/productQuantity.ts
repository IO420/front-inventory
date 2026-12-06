import type { InventoryFormState } from "@/types/inventory";

export function validateProductQuantityStep(
  data: Pick<InventoryFormState, "selectedProduct" | "quantity" | "minStock">,
): string | null {
  if (!data.selectedProduct) {
    return "Busca y selecciona el producto que deseas ingresar.";
  }

  const qty = Number(data.quantity);
  if (!data.quantity.trim() || !Number.isSafeInteger(qty) || qty <= 0) {
    return "La cantidad debe ser un número entero mayor que cero.";
  }

  if (data.minStock.trim() !== "") {
    const min = Number(data.minStock);
    if (Number.isNaN(min) || min < 0 || !Number.isInteger(min)) {
      return "El stock mínimo debe ser un número entero mayor o igual a 0.";
    }
  }

  return null;
}
