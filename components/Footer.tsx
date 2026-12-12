import { content } from "@/data/content";
import styles from "./Footer.module.css";

export default function Footer() {
  const { site, footer, ui } = content;
  // Année calculée au moment du build (le site est statique).
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {year} {site.name}
        </p>

        <ul className={styles.links}>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          {/* LinkedIn affiché seulement si le lien est renseigné dans data/content.ts */}
          {site.linkedin && (
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                {ui.linkedinLabel}
                <span className="sr-only"> {ui.newTabHint}</span>
              </a>
            </li>
          )}
        </ul>

        <p className={styles.note}>{footer.note}</p>
      </div>
    </footer>
  );
}
