import Image from "next/image";
import { content, type ProjectStatus } from "@/data/content";
import Section from "../Section";
import Tag, { type TagVariant } from "../Tag";
import styles from "./Projects.module.css";

// Chaque statut a son style d'étiquette.
const statusVariant: Record<ProjectStatus, TagVariant> = {
  personal: "accent",
  "in-progress": "outline",
  professional: "deep",
};

export default function Projects() {
  const { projects, ui } = content;

  return (
    <Section id="projects" title={projects.heading}>
      <ol className={styles.list}>
        {projects.items.map((project, index) => (
          <li key={project.name}>
            {/* data-lane : numéro de couloir décoratif, affiché en CSS (::after),
                donc ignoré par les lecteurs d'écran et les tests de contraste. */}
            <article
              className={styles.card}
              data-lane={String(index + 1).padStart(2, "0")}
            >

              <div className={styles.head}>
                <Tag variant={statusVariant[project.status]}>
                  {projects.statusLabels[project.status]}
                </Tag>
                <h3 className={styles.name}>{project.name}</h3>
                {project.period && <p className={styles.period}>{project.period}</p>}
                <p className={styles.summary}>{project.summary}</p>

                {project.stack.length > 0 && (
                  <>
                    <p className="sr-only">{projects.stackLabel}</p>
                    <ul className={styles.stack}>
                      {project.stack.map((tech) => (
                        <li key={tech}>
                          <Tag>{tech}</Tag>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {/* TODO Rokhaya : lien affiché seulement si project.github est
                    renseigné dans data/content.ts. */}
                {project.github && (
                  <a
                    href={project.github}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {projects.githubLabel}
                    <span className="sr-only"> {ui.newTabHint}</span>
                  </a>
                )}
              </div>

              <ul className={styles.highlights}>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              {/* TODO Rokhaya : capture affichée seulement si project.image est renseigné. */}
              {project.image && (
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 56rem) 70rem, 100vw"
                  className={styles.image}
                />
              )}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
