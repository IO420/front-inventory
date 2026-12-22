import { Suspense } from "react";
import LowStockProducts from "@/components/inventory/stock/LowStockProducts";
import { getLowStockProductsAction } from "@/actions/private/inventory/getLowStockProducts";

async function LowStockContent() {
  const response = await getLowStockProductsAction();

  if (!response.success) {
    return (
      <div style={{ padding: "24px", textAlign: "center", color: "#d94242" }}>
        <p>
          {response.error ||
            "No se pudieron cargar los productos con stock bajo."}
        </p>
      </div>
    );
  }

  return <LowStockProducts initialProducts={response.data ?? []} />;
}

export default function LowStockPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: "24px", textAlign: "center", color: "#78869a" }}>
          Cargando productos con stock bajo...
        </div>
      }
    >
      <LowStockContent />
    </Suspense>
  );
}
//IO
