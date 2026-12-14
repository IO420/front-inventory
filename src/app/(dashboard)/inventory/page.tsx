import SectionProduct from "@/components/product/sectionProduct";
import { Suspense } from "react";
import styles from "@/components/product/searchProduct.module.css";

export default async function Inventory(props: {
  searchParams?: Promise<{ product?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <section className={styles.togleContainer}>
          <h1 className={styles.text}>Productos en Inventario</h1>
        </section>
      }
    >
      <SectionProduct searchParams={props.searchParams} />
    </Suspense>
  );
}
//IO
