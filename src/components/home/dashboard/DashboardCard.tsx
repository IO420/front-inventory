"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { apiServerRequest } from "@/actions/private/apiConfig/config";
import styles from "./DashboardCard.module.css";

export interface DashboardCardProps {
  title: string;
  apiEndpoint?: string;
  fallbackValue?: number | string;

  /** Prop to extract the value of JSON optional */
  valueKey?: string;
  icon: React.ReactNode;

  /** text button */
  actionLabel?: string;

  /** href to redirect */
  actionHref?: string;
  onActionClick?: () => void;

  /** Color variant */
  variant?: "default" | "warning" | "danger" | "success";
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  apiEndpoint,
  fallbackValue = 0,
  valueKey = "count",
  icon,
  actionLabel,
  actionHref,
  onActionClick,
  variant = "default",
}) => {
  const [value, setValue] = useState<number | string>(fallbackValue);
  const [loading, setLoading] = useState<boolean>(!!apiEndpoint);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (!apiEndpoint) return;

    let isMounted = true;
    setLoading(true);

    apiServerRequest(apiEndpoint)
      .then((res) => {
        if (!isMounted) return;

        if (res.success && res.data !== undefined) {
          const data = res.data;

          const countVal =
            typeof data === "object" && data !== null
              ? (data[valueKey] ?? data.total ?? data.count ?? 0)
              : data;

          setValue(countVal);
          setError(false);
        } else {
          setError(true);
        }
      })
      .catch((err) => {
        console.error(`Error en DashboardCard (${apiEndpoint}):`, err);
        if (isMounted) setError(true);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [apiEndpoint, valueKey]);

  const cardContent = (
    <>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <div className={styles.iconWrapper}>{icon}</div>
      </div>

      <div className={styles.body}>
        {loading ? (
          <div className={styles.skeleton} />
        ) : error ? (
          <span className={styles.errorText}>--</span>
        ) : (
          <h2 className={styles.value}>{value}</h2>
        )}
      </div>

      {actionLabel && (actionHref || onActionClick) && (
        <div className={styles.footer}>
          {actionHref ? (
            <span className={styles.actionLink}>
              <span>{actionLabel}</span>
              <svg
                className={styles.arrowIcon}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 01.02-1.06L11.16 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          ) : (
            <button
              type="button"
              onClick={onActionClick}
              className={styles.actionButton}
            >
              <span>{actionLabel}</span>
              <svg
                className={styles.arrowIcon}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 01.02-1.06L11.16 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
      )}
    </>
  );

  if (actionHref) {
    return (
      <Link
        href={actionHref}
        className={`${styles.card} ${styles[variant]} ${styles.clickableCard}`}
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <div className={`${styles.card} ${styles[variant]}`}>{cardContent}</div>
  );
};

export default DashboardCard;
//IO
