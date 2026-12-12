import type { ReactNode } from "react";
import type { SectionId } from "@/data/content";
import styles from "./Section.module.css";

type Props = {
  id: Exclude<SectionId, "home">;
  title: string;
  children?: ReactNode;
  /** "deep" = fond vert profond (section Contact). */
  tone?: "default" | "deep";
};

// Gabarit commun aux sections À propos, Compétences, Projets et Contact :
// <section> ancrée + titre h2 relié par aria-labelledby.
export default function Section({ id, title, children, tone = "default" }: Props) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`${styles.section} ${tone === "deep" ? styles.deep : ""}`}
    >
      <div className="container">
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
