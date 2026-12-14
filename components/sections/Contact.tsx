import { content } from "@/data/content";
import Section from "../Section";
import styles from "./Contact.module.css";

// Pas de formulaire (pas de backend) : un simple lien mailto.
export default function Contact() {
  const { contact, site, ui } = content;

  return (
    <Section id="contact" title={contact.heading} tone="deep">
      <p className={styles.text}>{contact.text}</p>

      <address className={styles.address}>
        <p className={styles.label}>{contact.emailLabel}</p>
        <a href={`mailto:${contact.email}`} className={styles.email}>
          {contact.email}
        </a>

        {/* Téléphone affiché seulement si contact.phone est renseigné (data/content.ts). */}
        {contact.phone && (
          <>
            <p className={`${styles.label} ${styles.phoneLabel}`}>{contact.phone.label}</p>
            <a href={contact.phone.href} className={styles.phone}>
              {contact.phone.display}
            </a>
          </>
        )}

        <p className={styles.place}>
          {contact.location} · {contact.mobility}
        </p>

        {/* LinkedIn affiché seulement si site.linkedin est renseigné (data/content.ts). */}
        {site.linkedin && (
          <a
            href={site.linkedin}
            className={styles.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.linkedinLabel}
            <span className="sr-only"> {ui.newTabHint}</span>
          </a>
        )}
      </address>
    </Section>
  );
}
