import styles from '@/styles/inner-page.module.css';

export default function Contact() {
  return (
    <main className={styles.main}>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>Contact Us</h1>
        </div>
      </div>
      
      <section className={styles.section}>
        <div className="container">
          <div className={styles.contentGrid}>
            <div className={styles.textContent}>
              <h2>Get In Touch</h2>
              <p>
                We are always here to help you. Whether you have a question about admissions, curriculum, or anything else, our team is ready to answer all your queries.
              </p>
              
              <form style={{ marginTop: '2rem' }}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Name</label>
                  <input type="text" className={styles.input} required placeholder="Your full name" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" className={styles.input} required placeholder="Your email address" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Message</label>
                  <textarea className={styles.textarea} required placeholder="How can we help you?"></textarea>
                </div>
                <button type="button" className={styles.submitBtn}>Send Message</button>
              </form>
            </div>
            
            <div className={styles.sidebar}>
              <div className={styles.infoCard}>
                <h3>Contact Information</h3>
                <ul className={styles.list}>
                  <li><strong>Address:</strong><br />123 Education Lane, Knowledge Park, Cityville, 10001</li>
                  <li style={{ marginTop: '1rem' }}><strong>Phone:</strong><br />+1 (234) 567-890<br />+1 (234) 567-891</li>
                  <li style={{ marginTop: '1rem' }}><strong>Email:</strong><br />info@bloomingdales.edu<br />admissions@bloomingdales.edu</li>
                  <li style={{ marginTop: '1rem' }}><strong>School Timings:</strong><br />Mon - Fri: 8:00 AM - 3:00 PM<br />Saturday: 8:00 AM - 12:00 PM</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
