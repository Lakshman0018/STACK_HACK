const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema(
  {
    mhid: { type: String, unique: true, index: true }, // e.g., MH26000001
    full_name: { type: String, required: true },
    college_id: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    gender: { type: String, enum: ['male', 'female', 'others'], required: true },
    dob: { type: String, required: true }, // store as "YYYY-MM-DD" string for easy match with your form
    event_name: { type: String },          // optional single event name (for backward compatibility)
    event_names: { type: [String], default: [] }, // array of event names for multiple events
    registration_fee: { type: Number, default: 0 }, // total registration fee
    paid_status: { type: String, enum: ['unpaid', 'paid', 'pending'], default: 'pending' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Participant', participantSchema);