import styles from '../css/gallery.module.css'

const images = [
  'Featured Before/After',
  'Salon Image', 'Salon Image', 'Salon Image',
  'Salon Image', 'Salon Image', 'Salon Image',
]

function Gallery() {
  return (
    <section className={styles.gallery} id="gallery">
      <div className={styles.galInner}>
        <div className={styles.secEyebrow}>Our Work</div>
        <h2>Transformations Gallery</h2>
        <div className={styles.galGrid}>
          {images.map((img, i) => (
            <div
              className={`${styles.galImg} ${i === 0 ? styles.featured : ''} animate-on-scroll`}
              key={i}
            >
              {img}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
