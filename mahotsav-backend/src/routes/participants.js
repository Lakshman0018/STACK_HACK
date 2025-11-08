const express = require('express');
const Participant = require('../models/Participant');
const { generateNextMHID } = require('../utils/generateMHID');

const router = express.Router();

/**
 * POST /api/participants/register
 * Body: { full_name, college_id, phone, email, gender, dob, event_name, event_names, registration_fee }
 * Returns: { mhid, participant }
 */
router.post('/register', async (req, res) => {
  try {
    const { full_name, college_id, phone, email, gender, dob, event_name, event_names, registration_fee } = req.body;

    if (!full_name || !college_id || !phone || !email || !gender || !dob) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const mhid = await generateNextMHID();

    const participant = await Participant.create({
      mhid,
      full_name,
      college_id,
      phone,
      email,
      gender: gender.toLowerCase(),
      dob,
      event_name: event_name || null,
      event_names: event_names || [],
      registration_fee: registration_fee || 0,
      paid_status: 'pending' // Default to pending for admin approval
    });

    // TODO (optional): trigger SMS/email here.

    return res.json({ 
      ok: true,
      mhid, 
      participant,
      message: 'Registration submitted successfully. Awaiting admin approval.' 
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/participants/:mhid
 */
router.get('/:mhid', async (req, res) => {
  try {
    const { mhid } = req.params;
    const participant = await Participant.findOne({ mhid });
    if (!participant) return res.status(404).json({ error: 'Not found' });
    return res.json({ participant });
  } catch (err) {
    console.error('Lookup error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * PATCH /api/participants/:mhid/payment
 * Body: { paid_status: 'paid' | 'unpaid' | 'pending' }
 */
router.patch('/:mhid/payment', async (req, res) => {
  try {
    const { mhid } = req.params;
    const { paid_status } = req.body;
    if (!['paid', 'unpaid', 'pending'].includes((paid_status || '').toLowerCase())) {
      return res.status(400).json({ error: 'Invalid paid_status' });
    }
    const participant = await Participant.findOneAndUpdate(
      { mhid },
      { paid_status: paid_status.toLowerCase() },
      { new: true }
    );
    if (!participant) return res.status(404).json({ error: 'Not found' });
    return res.json({ participant });
  } catch (err) {
    console.error('Payment update error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
