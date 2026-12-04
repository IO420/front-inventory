"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./smoothImage.module.css";

interface SmoothImageProps {
  src: string;
  alt: string;
}

export default function SmoothImage({ src, alt }: SmoothImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={styles.wrapper}>
      {!isLoaded && <div className={styles.skeleton} />}

      <Image
        src={src}
        alt={alt}
        fill
        style={{ objectFit: "contain" }}
        className={`${styles.image} ${isLoaded ? styles.loaded : styles.loading}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsLoaded(true)}
      />
    </div>
  );
}
