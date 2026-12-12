import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/data/content";
import Footer from "@/components/Footer";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: content.notFound.title,
};

export default function NotFound() {
  const { notFound } = content;

  return (
    <>
      <main className={`container ${styles.page}`}>
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <h1 className={styles.title}>{notFound.title}</h1>
        <p className={styles.text}>{notFound.text}</p>
        <Link href={notFound.back.href} className={styles.back}>
          {notFound.back.label}
        </Link>
      </main>
      {/* Footer aussi sur la 404 : liens LinkedIn/GitHub présents sur toutes les pages. */}
      <Footer />
    </>
  );
}
