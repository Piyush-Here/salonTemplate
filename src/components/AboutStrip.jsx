import styles from '../css/aboutstrip.module.css'

function AboutStrip() {
  return (
    <section className={styles.aboutStrip}>
      <div className={styles.aboutStripInner}>
        <div className={styles.stripItem}>
          <h3>12+</h3>
          <p>Years of Excellence</p>
        </div>
        <div className={styles.stripItem}>
          <h3>8000+</h3>
          <p>Happy Clients</p>
        </div>
        <div className={styles.stripItem}>
          <h3>20+</h3>
          <p>Expert Stylists</p>
        </div>
      </div>
    </section>
  )
}

export default AboutStrip
