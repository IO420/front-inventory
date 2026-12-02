"use client";

import { useState } from "react";
import StepWizard, { WizardStep } from "../validateBySteps/StepWizard";
import {
  INITIAL_INVENTORY_FORM,
  InventoryEntryData,
  InventoryFormState,
} from "@/types/inventory";

import ProductQuantityStep from "./steps/ProductQuantityStep";
import CommercialInfoStep from "./steps/CommercialInfoStep";
import SupplierStep from "./steps/SupplierStep";
import { validateProductQuantityStep } from "./validations/productQuantity";
import { validateCommercialInfoStep } from "./validations/commercialInfo";
import { validateSupplierStep } from "./validations/supplier";
import { mapInventoryFormToPayload } from "./mappers/inventoryEntry";

interface InventoryEntryCardProps {
  onSubmit: (data: InventoryEntryData) => void | Promise<void>;
  onClose?: () => void;
}

export default function InventoryEntryCard({
  onSubmit,
  onClose,
}: InventoryEntryCardProps) {
  const [formData, setFormData] = useState<InventoryFormState>(
    INITIAL_INVENTORY_FORM,
  );
  const [loading, setLoading] = useState(false);

  function updateFields(fields: Partial<InventoryFormState>) {
    setFormData((prev) => ({ ...prev, ...fields }));
  }

  async function handleFinish() {
    const data = mapInventoryFormToPayload(formData);

    try {
      setLoading(true);
      await onSubmit(data);
    } catch {
      throw new Error(
        "No se pudo registrar la entrada. Verifica los datos e inténtalo nuevamente.",
      );
    } finally {
      setLoading(false);
    }
  }

  const steps: WizardStep[] = [
    {
      id: "product-quantity",
      label: "Producto y cantidad",
      description: "Busca el producto por nombre o SKU.",
      validate: () => validateProductQuantityStep(formData),
      content: (
        <ProductQuantityStep
          data={formData}
          onChange={updateFields}
          disabled={loading}
        />
      ),
    },
    {
      id: "commercial-info",
      label: "Información comercial",
      description:
        "Define el costo de adquisición y, opcionalmente, el precio de venta.",
      validate: () => validateCommercialInfoStep(formData),
      content: (
        <CommercialInfoStep
          data={formData}
          onChange={updateFields}
          disabled={loading}
        />
      ),
    },
    {
      id: "supplier",
      label: "Proveedor",
      description:
        "Opcional. Busca un proveedor registrado, agrega uno nuevo o continúa sin asignar.",
      validate: () => validateSupplierStep(formData),
      content: (
        <SupplierStep
          data={formData}
          onChange={updateFields}
          disabled={loading}
        />
      ),
    },
  ];

  return (
    <StepWizard
      title="Ingreso a inventario"
      subtitle="Registra la entrada de productos existentes y sus datos de compra."
      steps={steps}
      onFinish={handleFinish}
      onClose={onClose}
      submitLabel="Registrar entrada"
      submittingLabel="Registrando..."
      isSubmitting={loading}
    />
  );
}
//IO