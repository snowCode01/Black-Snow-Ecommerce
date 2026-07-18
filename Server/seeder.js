import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import SiteConfig from './models/SiteConfig.js';
import SupportTicket from './models/SupportTicket.js';
import Order from './models/Order.js';
import Review from './models/Review.js';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    // Clear all existing data
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Category.deleteMany();
    await SiteConfig.deleteMany();
    await SupportTicket.deleteMany();
    await Review.deleteMany();

    // 1. Create Admin User
    const createdUsers = await User.insertMany([
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@blacksnow.com',
        password: 'password123', // Will be hashed by pre-save hook? Note: insertMany bypasses pre-save hooks in mongoose, so we must hash it or use .save()
        role: 'admin',
        phone: '1234567890'
      }
    ]);

    // To ensure password gets hashed properly, let's create the admin user via save
    await User.deleteMany();
    const adminUser = new User({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@blacksnow.com',
      password: 'password123', // Mongoose pre('save') hook will hash this!
      role: 'admin',
      phone: '1234567890'
    });
    await adminUser.save();
    console.log('✅ Admin User Created');

    // 2. Create Categories
    const createdCategories = await Category.insertMany([
      { name: 'Laptops', slug: 'laptops', icon: 'Laptop' },
      { name: 'Smartphones', slug: 'smartphones', icon: 'Smartphone' },
      { name: 'Accessories', slug: 'accessories', icon: 'Headphones' }
    ]);
    console.log('✅ Categories Created');

    const laptopCategory = createdCategories[0]._id;

    // 3. Create Sample Product
    const sampleProduct = new Product({
      name: 'MacBook Pro M3 Max',
      slug: 'macbook-pro-m3-max',
      description: 'The most advanced Mac ever built.',
      basePrice: 120000,
      brand: 'Apple',
      category: laptopCategory,
      stock: 15,
      specs: [
        { key: 'CPU', value: 'M3 Max 16-core' },
        { key: 'RAM', value: '36GB' }
      ]
    });
    await sampleProduct.save();
    console.log('✅ Sample Product Created');

    // 4. Create Default Site Config
    const siteConfig = new SiteConfig({
      appearance: {
        primaryColor: '#0ea5e9',
        accentColor: '#f97316',
        surfaceColor: '#ffffff',
        mode: 'light'
      },
      killSwitches: {
        homePageActive: true,
        productsPageActive: true,
        cartActive: true,
        checkoutActive: true
      },
      maintenanceMode: false
    });
    await siteConfig.save();
    console.log('✅ Site Config Created');

    console.log('🎉 Data Imported! Collections (Tables) are now created in MongoDB.');
    process.exit();
  } catch (error) {
    console.error(`❌ Error importing data: ${error.message}`);
    process.exit(1);
  }
};

importData();
