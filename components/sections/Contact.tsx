import { content } from "@/data/content";
import Section from "../Section";

// Phase 3 : phrase, email en très grand (mailto), ville et mobilité.
export default function Contact() {
  return <Section id="contact" title={content.contact.heading} tone="deep" />;
}
