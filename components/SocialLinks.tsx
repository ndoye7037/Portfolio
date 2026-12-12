import { content } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "./icons";
import styles from "./SocialLinks.module.css";

type Props = {
  /** "icons" : icônes seules (Footer). "text" : icône + nom (À propos). */
  variant: "icons" | "text";
};

// Liens vers les profils LinkedIn et GitHub, lus dans data/content.ts.
// Un lien non renseigné n'est pas affiché.
export default function SocialLinks({ variant }: Props) {
  const { site, ui } = content;

  const links = [
    { href: site.linkedin, label: ui.linkedinLabel, Icon: LinkedInIcon },
    { href: site.github, label: ui.githubLabel, Icon: GitHubIcon },
  ].filter((link): link is typeof link & { href: string } => Boolean(link.href));

  if (links.length === 0) return null;

  return (
    <ul className={`${styles.list} ${styles[variant]}`} aria-label={ui.socialLinksLabel}>
      {links.map(({ href, label, Icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <Icon className={styles.icon} />
            {/* En mode icônes, le nom reste lisible par les lecteurs d'écran. */}
            <span className={variant === "icons" ? "sr-only" : undefined}>{label}</span>
            <span className="sr-only"> {ui.newTabHint}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
