const express = require('express');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Participant = require('../models/Participant');
const { adminAuth, JWT_SECRET } = require('../middleware/adminAuth');

const router = express.Router();

/**
 * POST /api/admin/login
 * Body: { username, password }
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    // Validate against hardcoded credentials
    const isValid = Admin.validateAdmin(username, password);

    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { username, isAdmin: true },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({
      ok: true,
      message: 'Admin login successful',
      token,
      admin: { username }
    });
  } catch (err) {
    console.error('Admin login error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/admin/dashboard
 * Get all participants with their payment status
 * Requires admin authentication
 */
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const { paid_status, search, sort = '-createdAt' } = req.query;

    // Build query
    const query = {};
    if (paid_status && ['paid', 'unpaid', 'pending'].includes(paid_status)) {
      query.paid_status = paid_status;
    }
    if (search) {
      query.$or = [
        { mhid: { $regex: search, $options: 'i' } },
        { full_name: { $regex: search, $options: 'i' } },
        { college_id: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const participants = await Participant.find(query).sort(sort);

    // Get statistics
    const paidParticipants = await Participant.find({ paid_status: 'paid' });
    const revenue = paidParticipants.reduce((sum, p) => sum + (p.registration_fee || 0), 0);

    const stats = {
      total: await Participant.countDocuments(),
      paid: await Participant.countDocuments({ paid_status: 'paid' }),
      unpaid: await Participant.countDocuments({ paid_status: 'unpaid' }),
      pending: await Participant.countDocuments({ paid_status: 'pending' }),
      revenue: revenue
    };

    return res.json({
      ok: true,
      participants,
      stats
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/admin/participants/pending
 * Get all participants with pending payment status
 * Requires admin authentication
 */
router.get('/participants/pending', adminAuth, async (req, res) => {
  try {
    const pendingParticipants = await Participant.find({ paid_status: 'pending' })
      .sort('-createdAt');

    return res.json({
      ok: true,
      count: pendingParticipants.length,
      participants: pendingParticipants
    });
  } catch (err) {
    console.error('Pending participants error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * PATCH /api/admin/participants/:mhid/approve
 * Approve payment for a participant
 * Body: { paid_status: 'paid' | 'unpaid' | 'pending' }
 * Requires admin authentication
 */
router.patch('/participants/:mhid/approve', adminAuth, async (req, res) => {
  try {
    const { mhid } = req.params;
    const { paid_status } = req.body;

    if (!['paid', 'unpaid', 'pending'].includes((paid_status || '').toLowerCase())) {
      return res.status(400).json({ error: 'Invalid paid_status. Must be: paid, unpaid, or pending' });
    }

    const participant = await Participant.findOneAndUpdate(
      { mhid },
      { paid_status: paid_status.toLowerCase() },
      { new: true }
    );

    if (!participant) {
      return res.status(404).json({ error: 'Participant not found' });
    }

    return res.json({
      ok: true,
      message: `Payment status updated to ${paid_status}`,
      participant
    });
  } catch (err) {
    console.error('Payment approval error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * PATCH /api/admin/participants/approve-by-details
 * Approve payment by matching phone, full_name, or college_id
 * Body: { phone?, full_name?, college_id?, paid_status: 'paid' | 'unpaid' | 'pending' }
 * Requires admin authentication
 */
router.patch('/participants/approve-by-details', adminAuth, async (req, res) => {
  try {
    const { phone, full_name, college_id, paid_status } = req.body;

    if (!['paid', 'unpaid', 'pending'].includes((paid_status || '').toLowerCase())) {
      return res.status(400).json({ error: 'Invalid paid_status. Must be: paid, unpaid, or pending' });
    }

    // Build query to match by phone, full_name, or college_id
    const query = { $or: [] };
    
    if (phone) {
      query.$or.push({ phone: phone.trim() });
    }
    if (full_name) {
      query.$or.push({ full_name: full_name.trim() });
    }
    if (college_id) {
      query.$or.push({ college_id: college_id.trim() });
    }

    if (query.$or.length === 0) {
      return res.status(400).json({ error: 'At least one identifier (phone, full_name, or college_id) is required' });
    }

    const participant = await Participant.findOneAndUpdate(
      query,
      { paid_status: paid_status.toLowerCase() },
      { new: true }
    );

    if (!participant) {
      return res.status(404).json({ error: 'Participant not found with provided details' });
    }

    return res.json({
      ok: true,
      message: `Payment status updated to ${paid_status}`,
      participant
    });
  } catch (err) {
    console.error('Payment approval error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/admin/participants/:mhid
 * Get detailed information about a specific participant
 * Requires admin authentication
 */
router.get('/participants/:mhid', adminAuth, async (req, res) => {
  try {
    const { mhid } = req.params;
    const participant = await Participant.findOne({ mhid });

    if (!participant) {
      return res.status(404).json({ error: 'Participant not found' });
    }

    return res.json({
      ok: true,
      participant
    });
  } catch (err) {
    console.error('Participant lookup error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/admin/stats
 * Get overall statistics
 * Requires admin authentication
 */
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const stats = {
      total: await Participant.countDocuments(),
      paid: await Participant.countDocuments({ paid_status: 'paid' }),
      unpaid: await Participant.countDocuments({ paid_status: 'unpaid' }),
      pending: await Participant.countDocuments({ paid_status: 'pending' }),
      byGender: {
        male: await Participant.countDocuments({ gender: 'male' }),
        female: await Participant.countDocuments({ gender: 'female' }),
        others: await Participant.countDocuments({ gender: 'others' })
      }
    };

    // Get recent registrations (last 24 hours)
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    stats.recentRegistrations = await Participant.countDocuments({
      createdAt: { $gte: yesterday }
    });

    return res.json({
      ok: true,
      stats
    });
  } catch (err) {
    console.error('Stats error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/**
 * DELETE /api/admin/participants/:mhid
 * Delete a participant (use with caution)
 * Requires admin authentication
 */
router.delete('/participants/:mhid', adminAuth, async (req, res) => {
  try {
    const { mhid } = req.params;
    const participant = await Participant.findOneAndDelete({ mhid });

    if (!participant) {
      return res.status(404).json({ error: 'Participant not found' });
    }

    return res.json({
      ok: true,
      message: 'Participant deleted successfully',
      participant
    });
  } catch (err) {
    console.error('Delete participant error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
