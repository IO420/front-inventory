import { NewSupplier } from "@/types/supplier";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateNewSupplier(supplier: NewSupplier): string | null {
  const { name, phone, address, email } = supplier;

  if (!name.trim() || !phone.trim() || !address.trim() || !email.trim()) {
    return "Completa todos los campos obligatorios del nuevo proveedor o cancela su registro.";
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return "Ingresa un correo electrónico válido para el proveedor.";
  }

  return null;
}

export function validateSupplierStep(data: {
  showNewSupplier: boolean;
  supplier: NewSupplier;
}): string | null {
  if (!data.showNewSupplier) return null;
  return validateNewSupplier(data.supplier);
}
//IO