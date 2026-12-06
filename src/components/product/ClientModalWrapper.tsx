// src/components/product/ClientModalWrapper.tsx
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { apiServerRequest } from "@/actions/apiConfig/config";
import ProductDetailView from "./ProductDetailView";
import type { ProductDetailResponse } from "@/types/product";
import styles from "./productDetail.module.css";

export default function ClientModalWrapper() {
  const pathname = usePathname();
  const [detail, setDetail] = useState<ProductDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const segments = pathname.split("/").filter(Boolean);
    const id = Number(segments[segments.length - 1]);

    if (!id || Number.isNaN(id)) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);

    apiServerRequest<ProductDetailResponse>(`/inventory/${id}`).then((res) => {
      if (!isMounted) return;
      if (res.success && res.data) {
        setDetail(res.data);
      }
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [pathname]);

  if (loading) {
    return (
      <div className={styles.modalOverlay}>
        <div
          className={styles.card}
          style={{ padding: "32px", textAlign: "center" }}
        >
          Cargando información del producto...
        </div>
      </div>
    );
  }

  if (!detail) return null;

  return <ProductDetailView detail={detail} isModal={true} />;
}
//IO