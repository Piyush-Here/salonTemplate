import styles from '../css/nav.module.css'

function Nav() {
  function handleBook() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav>
      <div className={styles.navInner}>
        <div className={styles.logo}>
          <em>Lumière</em> <b>Salon</b>
        </div>
        <ul className={styles.navLinks}>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#team">Stylists</a></li>
          <li><a href="#booking">Book</a></li>
        </ul>
        <button className={styles.navBtn} onClick={handleBook}>
          Book Appointment
        </button>
      </div>
    </nav>
  )
}

export default Nav
