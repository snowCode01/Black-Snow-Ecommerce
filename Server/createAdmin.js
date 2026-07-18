import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();
    
    // Check if admin already exists and remove it if necessary
    await User.deleteOne({ email: 'admin@admin.com' });

    const adminUser = await User.create({
      firstName: 'Youssef',
      lastName: 'Wahed',
      email: 'admin@admin.com',
      password: 'Password123!',
      phone: '1234567899',
      role: 'admin',
      lastSeen: new Date('2026-07-17T12:47:27.824Z'),
      ipAddress: '160.56.193.196',
      isBanned: false,
      lastLoginDate: new Date('2026-07-17T09:31:51.047Z'),
      permissions: []
    });

    console.log('✅ Admin user successfully created:', adminUser.email);
    process.exit();
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

createAdmin();
