import type { ReactNode } from "react";
import styles from "./Tag.module.css";

export type TagVariant = "default" | "accent" | "deep" | "outline";

type Props = {
  children: ReactNode;
  variant?: TagVariant;
};

// Petite étiquette : compétences, technologies, statut de projet.
export default function Tag({ children, variant = "default" }: Props) {
  return <span className={`${styles.tag} ${styles[variant]}`}>{children}</span>;
}
