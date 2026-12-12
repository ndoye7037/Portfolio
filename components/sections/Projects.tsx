import { content } from "@/data/content";
import Section from "../Section";

// Phase 3 : une carte par projet avec son étiquette de statut.
export default function Projects() {
  return <Section id="projects" title={content.projects.heading} />;
}
