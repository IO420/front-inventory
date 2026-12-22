"use client";

import { useState } from "react";
import { PublicProduct } from "@/types/store";
import styles from "./storeProductCard.module.css";
import Image from "next/image";

interface StoreProductCardProps {
  product: PublicProduct;
}

export default function StoreProductCard({ product }: StoreProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const imageSrc = product.image?.trim() || "";
  const showImage = Boolean(imageSrc) && !imgError;

  const categoryLabel = product.categories?.[0]?.name || "General";

  const priceInUnits = Number(product.price || 0) / 100;

  const formattedPrice = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  }).format(Number.isFinite(priceInUnits) ? priceInUnits : 0);

  return (
    <article className={styles.card}>
      <div className={styles.imageStage}>
        {showImage ? (
          <Image
            src={imageSrc}
            alt={product.name}
            className={styles.productImage}
            loading="lazy"
            onError={() => setImgError(true)}
            fill
          />
        ) : (
          <div className={styles.placeholderBox} aria-hidden="true">
            <span className={styles.placeholderEmoji}>📦</span>
            <span className={styles.placeholderCategory}>{categoryLabel}</span>
          </div>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title} title={product.name}>
          {product.name}
        </h3>

        <div className={styles.footer}>
          <span className={styles.price}>{formattedPrice}</span>
        </div>
      </div>
    </article>
  );
}
//IO
