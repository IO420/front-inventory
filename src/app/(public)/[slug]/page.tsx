import { Suspense } from "react";
import { StoreThemeRenderer } from "@/components/public-store/StoreThemeRenderer";
import { notFound } from "next/navigation";
import { getPublicStoreBySlugAction } from "@/actions/public/organizations/getPublicStore";
import { getPublicCatalogAction } from "@/actions/public/inventory/getPublicCatalog";
import type { Metadata } from "next";

type Props = PageProps<"/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const title = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: `${title}`,
    description: `Consulta los productos y precios de ${title}.`,
  };
}

async function StoreContent({ params }: Pick<PageProps<"/[slug]">, "params">) {
  const { slug } = await params;

  const [storeResponse, catalogResponse] = await Promise.all([
    getPublicStoreBySlugAction(slug),
    getPublicCatalogAction(1),
  ]);

  if (!storeResponse.success || !storeResponse.data) {
    notFound();
  }

  const organization = storeResponse.data.organization ?? storeResponse.data;
  const products =
    catalogResponse.success && Array.isArray(catalogResponse.data)
      ? catalogResponse.data
      : (storeResponse.data.products ?? []);
  const themeConfig = storeResponse.data.themeConfig ?? { template: "default" };

  console.log("page", products);
  return (
    <StoreThemeRenderer
      organization={organization}
      products={products}
      themeConfig={themeConfig}
    />
  );
}

export default function PublicStoreProductsPage({
  params,
}: PageProps<"/[slug]">) {
  return (
    <Suspense>
      <StoreContent params={params} />
    </Suspense>
  );
}
//IO