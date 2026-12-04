import { Suspense } from "react";
import ProductDetailLoader from "@/components/product/ProductDetailLoader";
import styles from "@/components/product/productDetail.module.css";

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <section className={styles.pageContainer}>
          <div className={styles.card} style={{ padding: "32px", textAlign: "center" }}>
            Cargando información del producto...
          </div>
        </section>
      }
    >
      <ProductDetailLoader params={params} isModal={false} />
    </Suspense>
  );
}