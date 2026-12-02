import { ProductFormData } from "@/types/product";

export function validateInitialInventory(
  formData: ProductFormData
): string | null {
  if (!formData.addToInventory) return null;

  const qty = Number(formData.quantity);
  const min = Number(formData.minStock);
  const cost = Number(formData.purchaseCost);

  if (!formData.quantity.trim() || !Number.isFinite(qty) || qty <= 0) {
    return "La cantidad inicial debe ser mayor a 0.";
  }
  if (formData.minStock.trim() === "" || !Number.isFinite(min) || min < 0) {
    return "Ingresa un stock mínimo válido (0 o mayor).";
  }
  if (
    formData.purchaseCost.trim() === "" ||
    !Number.isFinite(cost) ||
    cost < 0
  ) {
    return "Ingresa un precio de compra válido.";
  }
  if (formData.salePrice.trim() !== "") {
    const price = Number(formData.salePrice);
    if (!Number.isFinite(price) || price < 0) {
      return "Ingresa un precio de venta válido.";
    }
  }

  // Solo valida campos si el usuario abrió explícitamente el formulario de nuevo proveedor
  if (formData.showNewSupplier) {
    const { name, phone, address, email } = formData.supplier;
    if (!name.trim() || !phone.trim() || !address.trim() || !email.trim()) {
      return "Completa todos los campos obligatorios del proveedor o cancela su registro.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Ingresa un correo electrónico válido para el proveedor.";
    }
  }

  return null;
}