"use client";

import { ChangeEvent, useEffect, useState } from "react";
import styles from "../createProduct.module.css";
import { ProductFormData } from "@/types/product";

interface SecondStepProps {
  image: File | null;
  onChange: (fields: Partial<ProductFormData>) => void;
  disabled?: boolean;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export default function SecondStep({ image, onChange, disabled }: SecondStepProps) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      onChange({ image: null, imageError: "Selecciona un archivo de imagen válido." });
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      onChange({ image: null, imageError: "La imagen no debe superar los 5 MB." });
      event.target.value = "";
      return;
    }

    onChange({ image: file, imageError: "" });
  }

  return (
    <div className={styles.uploadArea}>
      {preview && image ? (
        <div className={styles.previewContainer}>
          <img
            src={preview}
            alt="Vista previa del producto"
            className={styles.preview}
          />
          <div className={styles.previewInfo}>
            <strong>{image.name}</strong>
            <span>{(image.size / 1024 / 1024).toFixed(2)} MB</span>
            <button
              type="button"
              className={styles.removeImage}
              onClick={() => onChange({ image: null, imageError: "" })}
              disabled={disabled}
            >
              Eliminar imagen
            </button>
          </div>
          <label htmlFor="image" className={styles.changeImage}>
            Cambiar
          </label>
        </div>
      ) : (
        <label htmlFor="image" className={styles.dropzone}>
          <span className={styles.uploadIcon}>
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 16V4m0 0L7 9m5-5 5 5M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <strong>Haz clic para subir una imagen</strong>
          <span>PNG, JPG, WEBP · Máximo 5 MB (Opcional)</span>
        </label>
      )}

      <input
        id="image"
        className={styles.fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={handleImageChange}
        disabled={disabled}
      />
    </div>
  );
}
//IO