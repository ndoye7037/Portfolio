import Image from "next/image";
import { content } from "@/data/content";
import Section from "../Section";
import SocialLinks from "../SocialLinks";
import CopyEmailButton from "../CopyEmailButton";
import styles from "./About.module.css";

export default function About() {
  const { about, site, ui } = content;

  return (
    <Section id="about" title={about.heading}>
      <div className={styles.grid}>
        <div className={styles.text}>
          {/* TODO Rokhaya : la photo s'affiche seulement si about.photo est
              renseigné dans data/content.ts. Absente = rien n'est affiché. */}
          {about.photo && (
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              width={about.photo.width}
              height={about.photo.height}
              sizes="(min-width: 48rem) 20rem, 60vw"
              className={styles.photo}
            />
          )}
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {/* Liens texte (avec icône) vers LinkedIn et GitHub + bouton de copie de l'email */}
          <div className={styles.social}>
            <SocialLinks variant="text" />
            <CopyEmailButton
              email={site.email}
              label={ui.copyEmailLabel}
              doneLabel={ui.copyEmailDone}
              errorLabel={ui.copyEmailError}
            />
          </div>
        </div>

        <div>
          <h3 className={styles.timelineTitle}>{about.timelineHeading}</h3>
          {/* Liste ordonnée : c'est une vraie chronologie, du plus récent au plus ancien. */}
          <ol className={styles.timeline}>
            {about.timeline.map((item) => (
              <li
                key={`${item.period}-${item.title}`}
                className={styles.item}
                data-kind={item.kind}
              >
                <p className={styles.meta}>
                  <span className={styles.period}>{item.period}</span>
                  <span className={styles.kind}>
                    {about.timelineKindLabels[item.kind]}
                  </span>
                </p>
                <p className={styles.itemTitle}>{item.title}</p>
                <p className={styles.org}>
                  {item.organization}
                  {item.place && <>, {item.place}</>}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
