import styles from './page.module.css';

export default function About() {
  return (
    <main className={styles.main}>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>About Blooming Dales</h1>
        </div>
      </div>
      
      <section className={styles.section}>
        <div className="container">
          <div className={styles.contentGrid}>
            <div className={styles.textContent}>
              <h2>Our History</h2>
              <p>
                Founded in 1995, Blooming Dales School has been a beacon of academic excellence for nearly three decades. 
                What started as a small community school has now grown into a premier educational institution, shaping 
                the minds of thousands of students who have gone on to achieve greatness in various fields.
              </p>
              
              <h2>Vision & Mission</h2>
              <p>
                <strong>Vision:</strong> To be a globally recognized institution that nurtures lifelong learners, 
                fosters critical thinking, and instills strong moral values.
              </p>
              <p>
                <strong>Mission:</strong> To provide a safe, inclusive, and stimulating learning environment where 
                every student is empowered to discover their full potential and become responsible global citizens.
              </p>
              
              <h2>Principal's Message</h2>
              <p>
                "At Blooming Dales, we believe that education is not just about imparting knowledge, but about 
                igniting curiosity. Our dedicated faculty ensures that every child receives the attention and guidance 
                they need to thrive in a rapidly changing world." 
                <br /><br />
                <em>- Dr. Sarah Jenkins, Principal</em>
              </p>
            </div>
            
            <div className={styles.sidebar}>
              <div className={styles.infoCard}>
                <h3>Quick Facts</h3>
                <ul className={styles.list}>
                  <li><strong>Established:</strong> 1995</li>
                  <li><strong>Affiliation:</strong> National Board of Education</li>
                  <li><strong>Student-Teacher Ratio:</strong> 15:1</li>
                  <li><strong>Campus Size:</strong> 25 Acres</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
