import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cafe-relish';

const resetAndCreateAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('📦 Connected to MongoDB');

    // Delete existing admin if any
    const deletedResult = await User.deleteMany({ email: 'admin@cafe-relish.com' });
    if (deletedResult.deletedCount > 0) {
      console.log(`⚠️ Deleted ${deletedResult.deletedCount} existing admin account(s)`);
    }

    // Create fresh new admin
    const adminUser = new User({
      name: 'Café Relish Admin',
      email: 'admin@cafe-relish.com',
      password: 'supersecretpassword',
      role: 'admin'
    });

    const savedAdmin = await adminUser.save();
    
    console.log('✅ Success! New admin user created.');
    console.log('-----------------------------');
    console.log('Admin ID:', savedAdmin._id);
    console.log('Email: admin@cafe-relish.com');
    console.log('Password: supersecretpassword');
    console.log('Role: admin');
    console.log('-----------------------------');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
};

resetAndCreateAdmin();
