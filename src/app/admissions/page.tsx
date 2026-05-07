import styles from '@/styles/inner-page.module.css';

export default function Admissions() {
  return (
    <main className={styles.main}>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>Admissions</h1>
        </div>
      </div>
      
      <section className={styles.section}>
        <div className="container">
          <div className={styles.contentGrid}>
            <div className={styles.textContent}>
              <h2>Admission Procedure</h2>
              <p>
                We welcome students from diverse backgrounds who demonstrate a passion for learning and a desire to contribute positively to our community. The admission process involves the following steps:
              </p>
              <ol className={styles.list} style={{ paddingLeft: '20px', listStyle: 'decimal' }}>
                <li>Submit the online inquiry form or visit the campus.</li>
                <li>Purchase and submit the admission form along with required documents.</li>
                <li>Attend an interactive session (for students and parents).</li>
                <li>Final selection and fee payment.</li>
              </ol>
              
              <h2>Eligibility Criteria</h2>
              <p>
                Admissions are granted based on the age criteria set by the education board and the availability of seats in the respective grades.
              </p>

              <h2>Online Inquiry Form</h2>
              <p>Please fill out this form to register your interest, and our admissions office will contact you shortly.</p>
              
              <form className={styles.formGroup} style={{ marginTop: '2rem' }}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Parent's Name</label>
                  <input type="text" className={styles.input} required placeholder="Enter your full name" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" className={styles.input} required placeholder="Enter email address" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input type="tel" className={styles.input} required placeholder="Enter phone number" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Child's Name</label>
                  <input type="text" className={styles.input} required placeholder="Enter child's name" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Grade Applying For</label>
                  <select className={styles.input} required>
                    <option value="">Select a Grade</option>
                    <option value="pre-primary">Pre-Primary</option>
                    <option value="primary">Primary (1-5)</option>
                    <option value="middle">Middle (6-8)</option>
                    <option value="high">High School (9-12)</option>
                  </select>
                </div>
                <button type="button" className={styles.submitBtn}>Submit Inquiry</button>
              </form>
            </div>
            
            <div className={styles.sidebar}>
              <div className={styles.infoCard}>
                <h3>Required Documents</h3>
                <ul className={styles.list}>
                  <li>✓ Birth Certificate</li>
                  <li>✓ Transfer Certificate (if applicable)</li>
                  <li>✓ Previous Year Report Card</li>
                  <li>✓ 4 Passport Size Photographs</li>
                  <li>✓ Parent's Address Proof</li>
                </ul>
              </div>
              <div className={styles.infoCard}>
                <h3>Fee Structure</h3>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                  Download the detailed fee structure for the current academic year.
                </p>
                <button className={styles.submitBtn} style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-primary-dark)' }}>
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
