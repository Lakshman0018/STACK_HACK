const Counter = require('../models/Counter');

// For Mahotsav 2k26 we’ll prefix "MH26"
const PREFIX = 'MH26';
const PAD = 6; // MH26 + 6 digits => MH26000001

async function generateNextMHID() {
  const counter = await Counter.findOneAndUpdate(
    { key: PREFIX },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  const n = String(counter.seq).padStart(PAD, '0');
  return `${PREFIX}${n}`;
}

module.exports = { generateNextMHID };
