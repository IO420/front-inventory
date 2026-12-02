"use client";

import { Fragment, useState, type FormEvent, type ReactNode } from "react";
import styles from "./stepWizard.module.css";

export interface WizardStep {
  id?: string | number;
  label: string;
  title?: string;
  description?: string;
  content: ReactNode;

  //Validate function, its use to validate before to go to the next step,
  // return string if ist false
  // return null | undefind if ist true
  validate?: () =>
    | string
    | null
    | undefined
    | Promise<string | null | undefined>;
}

export interface StepWizardProps {
  title: string;
  subtitle?: string;
  steps: WizardStep[];
  onFinish: () => void | Promise<void>;
  onClose?: () => void;
  submitLabel?: string;
  submittingLabel?: string;
  footerNote?: ReactNode;
  isSubmitting?: boolean;
}

export default function StepWizard({
  title,
  subtitle,
  steps,
  onFinish,
  onClose,
  submitLabel = "Finalizar",
  submittingLabel = "Guardando...",
  footerNote = (
    <>
      <span>*</span> Campos obligatorios
    </>
  ),
  isSubmitting = false,
}: StepWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [maxUnlockedIndex, setMaxUnlockedIndex] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [validating, setValidating] = useState<boolean>(false);

  if (!steps || steps.length === 0) return null;

  const activeStep = steps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;
  const isBusy = isSubmitting || validating;

  const formatStepNumber = (index: number) =>
    String(index + 1).padStart(2, "0");

  const runValidation = async (index: number): Promise<boolean> => {
    const step = steps[index];
    if (!step?.validate) {
      setError("");
      return true;
    }

    try {
      setValidating(true);
      const validationError = await step.validate();
      if (validationError) {
        setError(validationError);
        return false;
      }
      setError("");
      return true;
    } finally {
      setValidating(false);
    }
  };

  const handleNextStep = async (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    const isValid = await runValidation(currentStepIndex);
    if (!isValid) return;

    const nextIndex = currentStepIndex + 1;
    setCurrentStepIndex(nextIndex);
    if (nextIndex > maxUnlockedIndex) {
      setMaxUnlockedIndex(nextIndex);
    }
  };

  const handlePrevStep = () => {
    setError("");
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleStepClick = async (targetIndex: number) => {
    if (targetIndex === currentStepIndex || targetIndex > maxUnlockedIndex) {
      return;
    }

    if (targetIndex > currentStepIndex) {
      const isValid = await runValidation(currentStepIndex);
      if (!isValid) return;
    }

    setError("");
    setCurrentStepIndex(targetIndex);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isLastStep) {
      await handleNextStep();
      return;
    }

    for (let i = 0; i < steps.length; i++) {
      const isValid = await runValidation(i);
      if (!isValid) {
        setCurrentStepIndex(i);
        return;
      }
    }

    try {
      await onFinish();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al procesar la solicitud.",
      );
    }
  };

  return (
    <section className={styles.sectionCard}>
      <section className={styles.card}>
        {onClose && (
          <button
            type="button"
            className={styles.closeCardButton}
            onClick={onClose}
            disabled={isBusy}
          >
            ✕
          </button>
        )}

        <header className={styles.header}>
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
        </header>

        {/* Navegación dinámica generada según la cantidad de pasos */}
        <nav className={styles.stepperNav} aria-label="Pasos del formulario">
          {steps.map((step, index) => {
            const isActive = currentStepIndex === index;
            const isCompleted = maxUnlockedIndex > index;
            const isDisabled = index > maxUnlockedIndex || isBusy;

            return (
              <Fragment key={step.id ?? index}>
                <button
                  type="button"
                  onClick={() => handleStepClick(index)}
                  disabled={isDisabled}
                  className={`${styles.stepTab} ${
                    isActive ? styles.stepTabActive : ""
                  } ${isCompleted ? styles.stepTabCompleted : ""} ${
                    index > maxUnlockedIndex ? styles.stepTabDisabled : ""
                  }`}
                >
                  <span className={styles.stepTabNumber}>
                    {formatStepNumber(index)}
                  </span>
                  <span className={styles.stepTabLabel}>{step.label}</span>
                </button>

                {index < steps.length - 1 && (
                  <div className={styles.stepDivider} />
                )}
              </Fragment>
            );
          })}
        </nav>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div key={currentStepIndex} className={styles.stepContent}>
            <div className={styles.sectionTitle}>
              <span className={styles.step}>
                {formatStepNumber(currentStepIndex)}
              </span>
              <div>
                <h3>{activeStep.title ?? activeStep.label}</h3>
                {activeStep.description && <p>{activeStep.description}</p>}
              </div>
            </div>

            {/* Contenido inyectado del paso actual */}
            {activeStep.content}
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <footer className={styles.footer}>
            <p>{footerNote}</p>

            <div className={styles.actions}>
              {!isFirstStep && (
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={handlePrevStep}
                  disabled={isBusy}
                >
                  Anterior
                </button>
              )}

              {!isLastStep ? (
                <button
                  key="next-step-btn"
                  type="button"
                  className={styles.submitButton}
                  onClick={handleNextStep}
                  disabled={isBusy}
                >
                  {validating ? "Validando..." : "Siguiente paso"}
                  {!validating && <span aria-hidden="true"></span>}
                </button>
              ) : (
                <button
                  key="submit-step-btn"
                  type="submit"
                  className={styles.submitButton}
                  disabled={isBusy}
                >
                  {isSubmitting ? submittingLabel : submitLabel}
                  {!isSubmitting && <span aria-hidden="true">✓</span>}
                </button>
              )}
            </div>
          </footer>
        </form>
      </section>
    </section>
  );
}
//IO
