import { content } from "@/data/content";
import Section from "../Section";
import Tag from "../Tag";
import styles from "./Skills.module.css";

export default function Skills() {
  const { skills } = content;

  return (
    <Section id="skills" title={skills.heading}>
      <ul className={styles.grid}>
        {skills.groups.map((group) => (
          <li key={group.title} className={styles.card}>
            <h3 className={styles.title}>{group.title}</h3>
            <ul className={styles.tags}>
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
