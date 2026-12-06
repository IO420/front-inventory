"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import StepWizard, {
  WizardStep,
} from "@/components/validateBySteps/StepWizard";
import FirstStep from "./steps/FirstStep";
import SecondStep from "./steps/SecondStep";
import ThirdStep from "./steps/ThirdStep";
import {
  validateGeneralInfo,
  validateInitialInventory,
  validateProductImage,
} from "./validations";
import { INITIAL_PRODUCT_FORM, ProductFormData } from "@/types/product";

import {
  createProductAction,
  uploadProductImageAction,
} from "@/actions/products/createProductAction";
import {
  mapProductFormToInventoryEntry,
  mapProductFormToPayload,
  mapProductImageToFormData,
} from "./mappers/createProduct";
import { registerInventoryEntryAction } from "@/actions/inventory/registerInventoryEntry";

interface CreateProductProps {
  idBranch?: number;
  onSuccess?: () => void;
  onClose?: () => void;
}

export default function CreateProduct({
  idBranch,
  onSuccess,
  onClose,
}: CreateProductProps) {
  const router = useRouter();
  const [formData, setFormData] =
    useState<ProductFormData>(INITIAL_PRODUCT_FORM);
  const [loading, setLoading] = useState(false);

  function updateFields(fields: Partial<ProductFormData>) {
    setFormData((prev) => ({ ...prev, ...fields }));
  }

  async function handleFinish() {
    try {
      setLoading(true);

      // 1. Crear el producto en el catálogo
      const payload = mapProductFormToPayload(formData);
      const result = await createProductAction(payload);

      if (!result.success) {
        if (result.status === 401) {
          router.push("/login");
          return;
        }
        const errorMsg = Array.isArray(result.error)
          ? result.error.join(", ")
          : result.error || "No se pudo registrar el producto.";
        throw new Error(errorMsg);
      }

      const createdProductId = result.data?.id_product;
      if (formData.image && createdProductId) {
        const imgFormData = mapProductImageToFormData(formData.image);
        await uploadProductImageAction(createdProductId, imgFormData);
      }

      if (formData.addToInventory && createdProductId) {
        const entryPayload = mapProductFormToInventoryEntry(
          formData,
          createdProductId,
          idBranch,
        );

        const entryResult = await registerInventoryEntryAction(entryPayload);

        if (!entryResult.success) {
          if (entryResult.status === 401) {
            router.push("/login");
            return;
          }
          const entryError = Array.isArray(entryResult.error)
            ? entryResult.error.join(", ")
            : entryResult.error ||
              "El producto se creó, pero no se pudo ingresar al inventario.";
          throw new Error(entryError);
        }
      }

      if (onSuccess) onSuccess();
      else if (onClose) onClose();
      else router.push("/products");
    } finally {
      setLoading(false);
    }
  }

  const steps: WizardStep[] = [
    {
      id: "general-info",
      label: "Información general",
      description: "Identifica y clasifica el producto en el catálogo.",
      validate: () => validateGeneralInfo(formData),
      content: (
        <FirstStep data={formData} onChange={updateFields} disabled={loading} />
      ),
    },
    {
      id: "product-image",
      label: "Imagen",
      title: "Imagen del producto",
      description:
        "Opcional. Agrega una fotografía para identificarlo rápidamente.",
      validate: () => validateProductImage(formData),
      content: (
        <SecondStep
          image={formData.image}
          onChange={updateFields}
          disabled={loading}
        />
      ),
    },
    {
      id: "initial-inventory",
      label: "Inventario inicial",
      title: "Ingreso a inventario",
      description:
        "Decide si deseas registrar existencias iniciales ahora o solo guardar el producto.",
      validate: () => validateInitialInventory(formData),
      content: (
        <ThirdStep data={formData} onChange={updateFields} disabled={loading} />
      ),
    },
  ];

  return (
    <StepWizard
      title="Crear producto"
      subtitle="Completa las fases para registrar el producto y, si deseas, ingresarlo al inventario."
      steps={steps}
      onFinish={handleFinish}
      onClose={onClose}
      submitLabel={
        formData.addToInventory
          ? "Crear producto e inventario"
          : "Crear producto"
      }
      submittingLabel="Registrando..."
      isSubmitting={loading}
    />
  );
}
//IO
