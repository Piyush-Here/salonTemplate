import { useState } from 'react'
import styles from '../css/booking.module.css'

function Booking() {
  const [form, setForm] = useState({
    fullName: '', phone: '', email: '',
    service: 'Hair Cut & Styling',
    date: '', time: '10:00 AM', notes: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit() {
    if (!form.fullName || !form.phone) {
      setError('Please fill in Name and Phone.')
      return
    }
    setError('')
    try {
      const res = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Server unreachable. Please try again later.')
    }
  }

  return (
    <section className={styles.booking} id="booking">
      <div className={styles.bookingInner}>
        <h2>Book Your <em>Appointment</em></h2>
        <p>Choose your service and we'll confirm your slot within the hour.</p>

        <div className={styles.bkGrid}>
          <div className={styles.fg}>
            <label>Full Name *</label>
            <input
              type="text" name="fullName" placeholder="Your name"
              value={form.fullName} onChange={handleChange}
            />
          </div>
          <div className={styles.fg}>
            <label>Phone *</label>
            <input
              type="tel" name="phone" placeholder="+91 XXXXX XXXXX"
              value={form.phone} onChange={handleChange}
            />
          </div>
          <div className={styles.fg}>
            <label>Email</label>
            <input
              type="email" name="email" placeholder="your@email.com"
              value={form.email} onChange={handleChange}
            />
          </div>
          <div className={styles.fg}>
            <label>Service *</label>
            <select name="service" value={form.service} onChange={handleChange}>
              <option>Hair Cut & Styling</option>
              <option>Colouring / Highlights</option>
              <option>Facial / Skin Care</option>
              <option>Bridal Package</option>
              <option>Nail Art / Manicure</option>
              <option>Waxing / Threading</option>
              <option>Multiple Services</option>
            </select>
          </div>
          <div className={styles.fg}>
            <label>Preferred Date *</label>
            <input
              type="date" name="date"
              value={form.date} onChange={handleChange}
            />
          </div>
          <div className={styles.fg}>
            <label>Preferred Time</label>
            <select name="time" value={form.time} onChange={handleChange}>
              <option>10:00 AM</option>
              <option>11:00 AM</option>
              <option>12:00 PM</option>
              <option>1:00 PM</option>
              <option>2:00 PM</option>
              <option>3:00 PM</option>
              <option>4:00 PM</option>
              <option>5:00 PM</option>
              <option>6:00 PM</option>
            </select>
          </div>
          <div className={`${styles.fg} ${styles.full}`}>
            <label>Special Requests / Notes</label>
            <textarea
              name="notes"
              placeholder="Allergy concerns, bridal date, reference photo link, etc."
              value={form.notes} onChange={handleChange}
            />
          </div>

          {error && (
            <div className={`${styles.bkError} ${styles.full}`}>{error}</div>
          )}

          <button
            className={`${styles.bkSubmit} ${styles.full}`}
            onClick={handleSubmit}
          >
            Confirm Appointment →
          </button>

          {submitted && (
            <div className={`${styles.bkSuccess} ${styles.full}`}>
              ✨ Appointment booked! We'll confirm your slot via WhatsApp within 30 minutes.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Booking
