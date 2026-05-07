import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContent}`}>
        <div className={styles.logo}>
          <Link href="/">
            <span className={styles.logoText}>Blooming Dales <span className={styles.accent}>School</span></span>
          </Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/about" className={styles.navLink}>About Us</Link>
          <Link href="/academics" className={styles.navLink}>Academics</Link>
          <Link href="/admissions" className={styles.navLink}>Admissions</Link>
          <Link href="/gallery" className={styles.navLink}>Gallery</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>
        </nav>
        <div className={styles.actions}>
          <Link href="/admissions" className={styles.ctaButton}>Apply Now</Link>
        </div>
      </div>
    </header>
  );
}
