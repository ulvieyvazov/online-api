require('dotenv').config();
const connectDB = require('../config/db');
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Order = require('../models/Order');

async function seed() {
  try {
    await connectDB();

    // Admin user
    const adminEmail = 'admin@example.com';
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      admin = await User.create({ name: 'Admin', email: adminEmail, password: 'password123', role: 'admin' });
      console.log('Created admin:', adminEmail);
    } else {
      if (admin.role !== 'admin') {
        admin.role = 'admin';
        await admin.save();
        console.log('Promoted existing user to admin:', adminEmail);
      } else {
        console.log('Admin already exists:', adminEmail);
      }
    }

    // Categories
    const categoriesData = [
      { name: 'Women' },
      { name: 'Men' },
      { name: 'Accessories' }
    ];

    const categories = [];
    for (const c of categoriesData) {
      let cat = await Category.findOne({ name: c.name });
      if (!cat) cat = await Category.create(c);
      categories.push(cat);
    }
    console.log('Categories ensured:', categories.map((c) => c.name).join(', '));

    // Products
    const productsData = [
      { name: 'Silk Scarf', description: 'Elegant silk scarf', price: 29.99, category: categories.find(c => c.name === 'Accessories')._id, images: [], countInStock: 20 },
      { name: 'Denim Jacket', description: 'Classic denim jacket', price: 79.99, category: categories.find(c => c.name === 'Women')._id, images: [], countInStock: 10 },
      { name: 'Leather Belt', description: 'Genuine leather belt', price: 39.99, category: categories.find(c => c.name === 'Men')._id, images: [], countInStock: 15 }
    ];

    for (const p of productsData) {
      let prod = await Product.findOne({ name: p.name });
      if (!prod) prod = await Product.create(p);
    }
    console.log('Products ensured');

    // Optional: create a sample user and an order
    const userEmail = 'user@example.com';
    let user = await User.findOne({ email: userEmail });
    if (!user) user = await User.create({ name: 'Sample User', email: userEmail, password: 'password123' });

    const someProduct = await Product.findOne();
    if (someProduct) {
      const orderExists = await Order.findOne({ user: user._id });
      if (!orderExists) {
        const order = await Order.create({
          user: user._id,
          orderItems: [{ product: someProduct._id, name: someProduct.name, qty: 1, price: someProduct.price }],
          shippingAddress: { address: '123 Main St', city: 'Baku', postalCode: 'AZ1000', country: 'Azerbaijan' },
          paymentMethod: 'cash',
          totalPrice: someProduct.price
        });
        console.log('Created sample order id:', order._id.toString());
      } else {
        console.log('Sample order already exists for user');
      }
    }

    console.log('Seeding complete.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
