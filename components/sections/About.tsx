import { content } from "@/data/content";
import Section from "../Section";

// Phase 3 : texte + frise verticale.
export default function About() {
  return <Section id="about" title={content.about.heading} />;
}
