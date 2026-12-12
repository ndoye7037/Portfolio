import { content } from "@/data/content";
import styles from "./Hero.module.css";

// Phase 2 : structure seulement (le seul h1 du site).
// Phase 3 : badge, accroche, boutons et piste de course SVG.
export default function Hero() {
  const { hero } = content;

  return (
    <section id="home" aria-labelledby="home-title" className={styles.hero}>
      <div className="container">
        <h1 id="home-title" className={styles.title}>
          {hero.title}
        </h1>
        <p className={styles.role}>{hero.role}</p>
      </div>
    </section>
  );
}
