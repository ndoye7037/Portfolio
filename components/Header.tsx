import { content } from "@/data/content";
import MobileMenu from "./MobileMenu";
import styles from "./Header.module.css";

// Server Component : la navigation bureau est du HTML pur, sans JavaScript.
// Seul le menu mobile (bouton ouvrir/fermer) a besoin de JavaScript.
export default function Header() {
  const { nav, ui } = content;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {/* Nom accessible = texte visible "Portfolio" + précision pour lecteurs d'écran. */}
        <a href="#home" className={styles.logo}>
          {ui.monogram}
          <span className="sr-only">, {ui.homeLinkLabel}</span>
        </a>

        <nav aria-label={ui.mainNavLabel} className={styles.desktopNav}>
          <ul className={styles.list}>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <MobileMenu
          items={nav}
          navLabel={ui.mainNavLabel}
          openLabel={ui.menuOpen}
          closeLabel={ui.menuClose}
        />
      </div>
    </header>
  );
}
