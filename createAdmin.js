import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cafe-relish';

const seedAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('📦 Connected to MongoDB');

    // Check if an admin already exists to prevent duplicates
    const adminExists = await User.findOne({ email: 'admin@cafe-relish.com' });
    
    if (adminExists) {
      console.log('⚠️ Admin account already exists!');
      process.exit(0);
    }

    // Create the new admin
    const adminUser = new User({
      name: 'Café Relish Admin',
      email: 'admin@cafe-relish.com',
      password: 'supersecretpassword', // Your User.js model will automatically hash this!
      role: 'admin'
    });

    await adminUser.save();
    
    console.log('✅ Success! Admin user created.');
    console.log('-----------------------------');
    console.log('Email: admin@cafe-relish.com');
    console.log('Password: supersecretpassword');
    console.log('-----------------------------');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
};

seedAdmin();