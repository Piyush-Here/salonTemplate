import styles from '../css/services.module.css'

const services = [
  { num: '01', title: 'Hair Styling & Cuts',     desc: 'Precision cuts, blowouts, keratin treatments, and braids tailored to your face shape and lifestyle.',             price: 'Starting ₹499' },
  { num: '02', title: 'Colouring & Highlights',  desc: 'Global colours, balayage, ombre, highlights — by certified L\'Oréal colour specialists.',                        price: 'Starting ₹799' },
  { num: '03', title: 'Skin & Facial Care',      desc: 'Hydra facials, brightening treatments, acne care, and anti-ageing therapies using premium products.',             price: 'Starting ₹999' },
  { num: '04', title: 'Bridal Packages',         desc: 'Complete bridal makeover — hair, makeup, mehendi coordination, trial session included.',                          price: 'Starting ₹15,000' },
  { num: '05', title: 'Nail Art & Manicure',     desc: 'Gel nails, acrylic extensions, nail art, spa manicure and pedicure by trained nail artists.',                    price: 'Starting ₹349' },
  { num: '06', title: 'Waxing & Threading',      desc: 'Precision threading, soft and hard wax services for face and body. Hygienic, quick, painless.',                  price: 'Starting ₹99' },
]

function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.secTop}>
        <div className={styles.secEyebrow}>What We Offer</div>
        <h2>Our Signature Services</h2>
      </div>
      <div className={styles.srvGrid}>
        {services.map((s, i) => (
          <div className={`${styles.srvItem} animate-on-scroll`} key={i}>
            <div className={styles.srvNum}>{s.num}</div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className={styles.srvPrice}>{s.price}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
