import styles from '../css/contact.module.css'

function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div>
        <div className={styles.secEyebrow}>Visit Us</div>
        <h2>Come See Us</h2>
        <div className={styles.cItem}>
          <span className={styles.cFlower}>✿</span>
          Lumière Salon, Plot 22, Saheed Nagar, Bhubaneswar 751007
        </div>
        <div className={styles.cItem}>
          <span className={styles.cFlower}>✿</span>
          +91 98765 43210 (WhatsApp bookings welcome)
        </div>
        <div className={styles.cItem}>
          <span className={styles.cFlower}>✿</span>
          hello@lumiere-salon.in
        </div>
        <div className={styles.cItem}>
          <span className={styles.cFlower}>✿</span>
          Tue–Sun: 10:00 AM – 8:00 PM | Mon: Closed
        </div>
      </div>
      <div className={styles.cMap}>Google Map Embed Here</div>
    </section>
  )
}

export default Contact
