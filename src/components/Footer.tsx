import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.footerSection}>
          <h3 className={styles.footerHeading}>Blooming Dales School</h3>
          <p className={styles.footerText}>
            Fostering academic excellence and holistic development in a modern, inspiring environment.
          </p>
        </div>
        <div className={styles.footerSection}>
          <h4 className={styles.footerSubHeading}>Quick Links</h4>
          <ul className={styles.footerLinks}>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/admissions">Admissions</Link></li>
            <li><Link href="/academics">Academics</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4 className={styles.footerSubHeading}>Contact Info</h4>
          <ul className={styles.footerText}>
            <li>123 Education Lane, Cityville</li>
            <li>Phone: +1 234 567 890</li>
            <li>Email: info@bloomingdales.edu</li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} Blooming Dales School. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
