import styles from '../css/team.module.css'

const stylists = [
  { name: 'Ananya Patra',  role: 'Senior Hair Stylist' },
  { name: 'Rekha Sahu',    role: 'Bridal Makeup Artist' },
  { name: 'Sunita Nayak',  role: 'Skin Specialist' },
  { name: 'Meghna Das',    role: 'Nail Artist' },
]

function Team() {
  return (
    <section className={styles.team} id="team">
      <div className={styles.secEyebrow}>Our Stylists</div>
      <h2>Meet Your Beauty Team</h2>
      <div className={styles.teamGrid}>
        {stylists.map((s, i) => (
          <div className={`${styles.teamCard} animate-on-scroll`} key={i}>
            <div className={styles.teamAvatar}>Photo</div>
            <h4>{s.name}</h4>
            <span>{s.role}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Team
