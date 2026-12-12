import { content } from "@/data/content";
import SocialLinks from "./SocialLinks";
import styles from "./Footer.module.css";

// Présent sur toutes les pages (accueil et 404).
export default function Footer() {
  const { site, footer } = content;
  // Année calculée au moment du build (le site est statique).
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {year} {site.name}
        </p>

        <div className={styles.links}>
          <a href={`mailto:${site.email}`} className={styles.email}>
            {site.email}
          </a>
          {/* Icônes LinkedIn et GitHub (liens lus dans data/content.ts) */}
          <SocialLinks variant="icons" />
        </div>

        <p className={styles.note}>{footer.note}</p>
      </div>
    </footer>
  );
}
