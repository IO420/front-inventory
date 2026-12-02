import { ProductFormData } from "@/types/product";

export function validateProductImage(formData: ProductFormData): string | null {
  if (formData.imageError) {
    return formData.imageError;
  }
  if (formData.image && !formData.image.type.startsWith("image/")) {
    return "El archivo seleccionado no es una imagen válida.";
  }
  return null;
}