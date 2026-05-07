import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroImageContainer}>
          <Image
            src="/school_hero.png"
            alt="Blooming Dales School Campus"
            fill
            className={styles.heroImage}
            priority
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to Blooming Dales School</h1>
          <p className={styles.heroSubtitle}>
            Fostering Academic Excellence and Holistic Development for the Leaders of Tomorrow.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/admissions" className={styles.primaryButton}>
              Apply for Admission
            </Link>
            <Link href="/about" className={styles.secondaryButton}>
              Explore Campus
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Message / Quick Stats */}
      <section className={`${styles.section} ${styles.sectionBg}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Choose Us?</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📚</div>
              <h3 className={styles.featureTitle}>Modern Curriculum</h3>
              <p className={styles.featureText}>
                Our curriculum is designed to challenge students and inspire a lifelong love of learning, blending traditional academics with modern technological integration.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🏫</div>
              <h3 className={styles.featureTitle}>State-of-the-art Infrastructure</h3>
              <p className={styles.featureText}>
                We provide an inspiring environment with modern classrooms, fully-equipped science and computer labs, and expansive sports facilities.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🌟</div>
              <h3 className={styles.featureTitle}>Holistic Development</h3>
              <p className={styles.featureText}>
                Beyond academics, we focus on sports, arts, and character building to ensure our students grow into well-rounded individuals.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Announcements & Upcoming Events Preview */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Latest Updates</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Upcoming Events</h3>
              <ul style={{textAlign: "left", color: "var(--color-text-muted)", listStyle: "circle", paddingLeft: "20px"}}>
                <li>Annual Science Fair - Oct 15</li>
                <li>Sports Meet 2026 - Nov 05</li>
                <li>Parent-Teacher Meeting - Nov 20</li>
              </ul>
            </div>
            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Notices</h3>
              <ul style={{textAlign: "left", color: "var(--color-text-muted)", listStyle: "circle", paddingLeft: "20px"}}>
                <li>Admission open for 2026-2027 session.</li>
                <li>Winter timings effective from Dec 1.</li>
                <li>Syllabus for Mid-Terms published.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
