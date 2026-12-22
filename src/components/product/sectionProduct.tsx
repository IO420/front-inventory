import SearchProduct from "./searchProduct";
import styles from "./searchProduct.module.css";
import { apiServerRequest } from "@/actions/private/apiConfig/config";
import type { Product } from "@/types/product";

async function fetchProducts(query: string): Promise<Product[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const response = await apiServerRequest<Product[]>(
    `/inventory/search/${encodeURIComponent(cleanQuery)}`,
  );

  if (!response.success || !response.data) {
    console.error("Error fetching products:", response.error);
    return [];
  }

  return response.data;
}

export default async function SectionProduct(props: {
  searchParams?: Promise<{ product?: string }>;
}) {
  const params = await props.searchParams;
  const productQuery = params?.product ?? "";

  const products = await fetchProducts(productQuery);

  return (
    <section className={styles.togleContainer}>
      <h1 className={styles.text}>Productos en Inventario</h1>

      <SearchProduct initialProducts={products} searchQuery={productQuery} />
    </section>
  );
}
//IO
