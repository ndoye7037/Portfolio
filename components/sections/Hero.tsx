import { content } from "@/data/content";
import styles from "./Hero.module.css";

export default function Hero() {
  const { hero } = content;

  return (
    <section id="home" aria-labelledby="home-title" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.badge}>{hero.badge}</p>

        <h1 id="home-title" className={styles.title}>
          {hero.title}
        </h1>

        <p className={styles.role}>{hero.role}</p>
        <p className={styles.pitch}>{hero.pitch}</p>

        <div className={styles.actions}>
          <a href={hero.primaryCta.href} className={styles.primary}>
            {hero.primaryCta.label}
          </a>
          <a href={hero.secondaryCta.href} className={styles.secondary}>
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>

      {/* Piste de course décorative : 3 lignes de couloir + une ligne jaune
          tracée une seule fois au chargement. Ignorée par les lecteurs d'écran. */}
      <svg
        className={styles.track}
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g className={styles.lanes}>
          <line x1="0" y1="20" x2="1200" y2="20" />
          <line x1="0" y1="60" x2="1200" y2="60" />
          <line x1="0" y1="100" x2="1200" y2="100" />
        </g>
        {/* Ligne de départ */}
        <line className={styles.start} x1="80" y1="20" x2="80" y2="100" />
        {/* La seule animation du site */}
        <line
          className={styles.runner}
          x1="80"
          y1="40"
          x2="1200"
          y2="40"
          pathLength={1}
        />
      </svg>
    </section>
  );
}
