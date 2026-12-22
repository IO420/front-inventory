"use client";

import { Fraunces } from "next/font/google";
import styles from "./storeHeroBanner.module.css";

const bannerDisplayFont = Fraunces({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export default function StoreHeroBanner() {
  return (
    <section className={styles.heroWrapper} aria-label="Banner principal">
      <div className={styles.heroCard}>
        <div className={styles.ambientGlow} aria-hidden="true" />
        <div className={styles.blobLeft} aria-hidden="true" />
        <div className={styles.blobRight} aria-hidden="true" />
        <div className={styles.gridOverlay} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <h1
              className={`${styles.heroTitle} ${bannerDisplayFont.className}`}
            >
              Explora un mundo <br />
              <span>lleno de color</span>
            </h1>

            <p className={styles.heroDescription}>
              Encuentra las mejores marcas profesionales y escolares: lápices de
              colores, plumones, marcadores y estuches de dibujo con
              pigmentación inigualable.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualContainer}>
              <div className={styles.colorPaletteBlob} aria-hidden="true" />
              <img
                src="/banner.png"
                alt="Surtido de lápices de colores, plumones y estuches de arte"
                className={styles.bannerImage}
              />
              <div className={styles.sparkle1} aria-hidden="true">
                ✦
              </div>
              <div className={styles.sparkle2} aria-hidden="true">
                ✦
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
//IO
