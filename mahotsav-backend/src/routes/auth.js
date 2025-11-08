const express = require('express');
const Participant = require('../models/Participant');

const router = express.Router();

/**
 * POST /api/auth/login
 * Body: { mhid, dob }
 */
router.post('/login', async (req, res) => {
  try {
    const { mhid, dob } = req.body;

    if (!mhid || !dob) {
      return res.status(400).json({ error: 'MHID and DOB required' });
    }

    const participant = await Participant.findOne({ mhid, dob });

    if (!participant) {
      return res.status(401).json({ error: 'Invalid MHID or DOB' });
    }

    const participantBasic = {
      mhid: participant.mhid,
      full_name: participant.full_name,
      event_name: participant.event_name,
      paid_status: participant.paid_status
    };

    return res.json({ ok: true, participant: participantBasic });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
