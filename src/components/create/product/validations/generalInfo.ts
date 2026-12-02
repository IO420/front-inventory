import { ProductFormData } from "@/types/product";

export function validateGeneralInfo(formData: ProductFormData): string | null {
  if (!formData.name.trim()) {
    return "El nombre del producto es obligatorio.";
  }
  if (!formData.brand.trim()) {
    return "La marca del producto es obligatoria.";
  }
  if (!formData.productType) {
    return "Selecciona una categoría para tu producto.";
  }
  if (!formData.unit) {
    return "Selecciona una unidad de medida.";
  }
  return null;
}