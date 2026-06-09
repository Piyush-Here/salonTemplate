import mongoose from 'mongoose'

const appointmentSchema = new mongoose.Schema({
  fullName:    { type: String, required: true },
  phone:       { type: String, required: true },
  email:       { type: String },
  service:     { type: String },
  date:        { type: String },
  time:        { type: String },
  notes:       { type: String },
  createdAt:   { type: Date, default: Date.now }
})

export default mongoose.model('Appointment', appointmentSchema)
