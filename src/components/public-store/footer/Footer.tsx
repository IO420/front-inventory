import { PublicOrganization } from "@/types/store";
import styles from "../defaultTemplate.module.css";

interface FooterProps {
  organizationName: PublicOrganization["organizationsName"];
}

export default function Footer({ organizationName }: FooterProps) {
  return (
    <footer className={styles.footerWrapper}>
      <div className={styles.footerBar}>
        <div className={styles.footerFeatures}>
          <span className={styles.footerFeatureItem}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </span>

          <span className={styles.footerDivider} aria-hidden="true" />

          <span className={styles.footerFeatureItem}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <span>Catálogo oficial de {organizationName}</span>
          </span>
        </div>

        <div className={styles.footerBrandCopy}>
          © {new Date().getFullYear()} {organizationName}
        </div>
      </div>
    </footer>
  );
}
//IO
