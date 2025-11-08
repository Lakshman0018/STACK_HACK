const mongoose = require('mongoose');
require('dotenv').config();

const Participant = require('./src/models/Participant');

async function addTestParticipant() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Create a test participant
    const testParticipant = {
      mhid: 'MH26000001',
      full_name: 'Test User',
      college_id: 'TEST123',
      phone: '9876543210',
      email: 'test@example.com',
      gender: 'male',
      dob: '2000-01-01',
      event_name: 'Cultural Dance',
      event_names: ['Cultural Dance', 'Music Competition'],
      registration_fee: 500,
      paid_status: 'paid'
    };

    // Check if participant already exists
    const existing = await Participant.findOne({ mhid: testParticipant.mhid });
    
    if (existing) {
      console.log('ℹ️  Test participant already exists:', existing.mhid);
      console.log('   Full Name:', existing.full_name);
      console.log('   DOB:', existing.dob);
    } else {
      const participant = await Participant.create(testParticipant);
      console.log('✅ Test participant created successfully!');
      console.log('   MHID:', participant.mhid);
      console.log('   Full Name:', participant.full_name);
      console.log('   DOB:', participant.dob);
    }

    console.log('\n📝 Login credentials:');
    console.log('   MHID: MH26000001');
    console.log('   DOB: 2000-01-01');

    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addTestParticipant();
