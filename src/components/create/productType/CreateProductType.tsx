"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createProductTypeAction } from "@/app/create/productType/createProductTypeAction";
import { ProductType } from "@/types/product";

import styles from "./createProductType.module.css";

interface CreateProductTypeProps {
  onSuccess?: (createdType: ProductType) => void;
  onClose?: () => void;
}

export default function CreateProductType({
  onSuccess,
  onClose,
}: CreateProductTypeProps) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("El nombre del tipo de producto es obligatorio.");
      return;
    }

    if (trimmedName.length > 255) {
      setError("El nombre no debe exceder los 255 caracteres.");
      return;
    }

    try {
      setLoading(true);
      const result = await createProductTypeAction({ name: trimmedName });

      if (!result.success) {
        if (result.status === 401) {
          router.push("/login");
          return;
        }

        const errorMsg = Array.isArray(result.error)
          ? result.error.join(", ")
          : result.error || "No se pudo registrar el tipo de producto.";
        setError(errorMsg);
        return;
      }

      if (onSuccess && result.data) {
        onSuccess(result.data);
      } else if (onClose) {
        onClose();
      } else {
        router.push("/create/productType");
      }
    } catch {
      setError("Ocurrió un error inesperado. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.sectionCard}>
      <section className={styles.card}>
        {onClose && (
          <button
            type="button"
            className={styles.closeCardButton}
            onClick={onClose}
            disabled={loading}
          >
            ✕ Cerrar
          </button>
        )}

        <header className={styles.header}>
          <div className={styles.headerInfo}>
            <h2>Nuevo tipo de producto</h2>
            <p>
              Crea una categoría para agrupar y organizar tus artículos en el
              inventario.
            </p>
          </div>
        </header>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="productTypeName">
              Nombre del tipo de producto <span>*</span>
            </label>
            <input
              id="productTypeName"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="Ej. Pintura acrílica, Cuadernos, Monografías..."
              maxLength={255}
              autoFocus
              disabled={loading}
            />
            <div className={styles.helperRow}>
              <small>
                Ejemplos: Lapiz adhesivo, Colores, Pintura vinílica, Libretas.
              </small>
              <small className={styles.counter}>{name.length}/255</small>
            </div>
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <footer className={styles.footer}>
            <p>
              <span>*</span> Campo obligatorio
            </p>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={() => {
                  setName("");
                  setError("");
                }}
                disabled={loading || !name}
              >
                Limpiar
              </button>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading || !name}
              >
                {loading ? "Guardando..." : "Crear tipo"}
                {!loading && <span aria-hidden="true"></span>}
              </button>
            </div>
          </footer>
        </form>
      </section>
    </section>
  );
}
//IO
