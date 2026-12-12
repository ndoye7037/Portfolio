"use client";

// Seul composant client du site : il doit réagir aux clics (état ouvert/fermé).

import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/data/content";
import styles from "./MobileMenu.module.css";

type Props = {
  items: NavItem[];
  navLabel: string;
  openLabel: string;
  closeLabel: string;
};

export default function MobileMenu({ items, navLabel, openLabel, closeLabel }: Props) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Touche Échap : ferme le menu et rend le focus au bouton.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className={styles.wrapper}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.icon} data-open={open} aria-hidden="true" />
      </button>

      <nav
        id={panelId}
        aria-label={navLabel}
        className={styles.panel}
        hidden={!open}
      >
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={styles.link}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
