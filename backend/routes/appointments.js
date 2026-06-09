import express from 'express'
import Appointment from '../models/Appointment.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const appointment = new Appointment(req.body)
    await appointment.save()
    res.status(201).json({ message: 'Appointment saved successfully' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
