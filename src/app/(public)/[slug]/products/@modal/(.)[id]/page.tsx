import { Suspense } from "react";
import ClientModalWrapper from "@/components/product/ClientModalWrapper";
import styles from "@/components/product/productDetail.module.css";

export default function ProductModalPage() {
  return (
    <Suspense
      fallback={
        <div className={styles.modalOverlay}>
          <div
            className={styles.card}
            style={{ padding: "32px", textAlign: "center" }}
          >
            Cargando información del producto...
          </div>
        </div>
      }
    >
      <ClientModalWrapper />
    </Suspense>
  );
}