"use client";

// Composant client : il faut JavaScript pour écrire dans le presse-papiers.
// Les textes arrivent en props (depuis data/content.ts, lu côté serveur),
// pour ne pas envoyer tout le contenu du site dans le JavaScript du navigateur.

import { useEffect, useState } from "react";
import { CopyIcon } from "./icons";
import styles from "./CopyEmailButton.module.css";

type Props = {
  email: string;
  label: string;
  doneLabel: string;
  errorLabel: string;
};

type Status = "idle" | "done" | "error";

export default function CopyEmailButton({ email, label, doneLabel, errorLabel }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  // Le message "Email copié !" disparaît après 3 secondes.
  // En cas d'échec, l'email reste affiché pour pouvoir le copier à la main.
  useEffect(() => {
    if (status !== "done") return;
    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      // Lève une erreur si l'API n'existe pas ou si la permission est refusée.
      await navigator.clipboard.writeText(email);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <span className={styles.wrapper}>
      <button type="button" className={styles.button} onClick={copy}>
        <CopyIcon className={styles.icon} />
        {label}
      </button>
      {/* role="status" : le message est annoncé par les lecteurs d'écran. */}
      <span role="status" className={styles.status}>
        {status === "done" && doneLabel}
        {status === "error" && (
          <>
            {errorLabel} <span className={styles.email}>{email}</span>
          </>
        )}
      </span>
    </span>
  );
}
