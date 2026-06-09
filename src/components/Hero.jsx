import styles from '../css/hero.module.css'

function Hero() {
  function handleBook() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })
  }
  function handleServices() {
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero}>
      <div className={styles.heroLeft}>
        <div className={styles.floralTag}>✿ Luxury Beauty Studio · Bhubaneswar</div>
        <h1>
          Beauty Is An <em>Art</em> We Perfect
        </h1>
        <p>
          From precision haircuts to bridal transformations — every visit is a curated
          experience designed entirely around you.
        </p>
        <div className={styles.heroCtas}>
          <button className={styles.ctaRose} onClick={handleBook}>
            Book Your Session
          </button>
          <button className={styles.ctaText} onClick={handleServices}>
            Our Services
          </button>
        </div>
      </div>
      <div className={styles.heroRight}>
        Hero Salon Image Here
        <div className={styles.starBadge}>
          <div className={styles.stars}>★★★★★</div>
          <strong>4.9 / 5</strong>
          <span>500+ Reviews</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
