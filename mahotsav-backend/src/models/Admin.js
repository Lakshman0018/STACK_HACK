const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
  },
  { timestamps: true }
);

// Hardcoded admin credentials
const ADMIN_CREDENTIALS = [
  { username: '231fa04d78', password: 'anushka' },
  { username: '231fa04d83', password: 'abhinandana' },
  { username: '231fa04d25', password: 'likitha' },
  { username: '231fa04d94', password: 'nissar' }
];

// Static method to validate admin credentials
adminSchema.statics.validateAdmin = function(username, password) {
  return ADMIN_CREDENTIALS.some(
    admin => admin.username === username && admin.password === password
  );
};

// Static method to get admin by username (for session/token purposes)
adminSchema.statics.getAdminByUsername = function(username) {
  const admin = ADMIN_CREDENTIALS.find(admin => admin.username === username);
  return admin ? { username: admin.username } : null;
};

module.exports = mongoose.model('Admin', adminSchema);
