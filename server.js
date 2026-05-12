import dotenv from 'dotenv';
dotenv.config(); // Loads your .env variables

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import axios from 'axios';

// Local Imports (MUST include .js extension in ES Modules)
import Product from './models/Product.js';
import Order from './models/Order.js';
import User from './models/User.js';
import authRoutes from './routes/authRoutes.js';
import { protect, adminOnly } from './middleware/authGuard.js';

const app = express();
const PORT = process.env.PORT || 5000;

// ========================
// Security & Middleware
// ========================
app.use(helmet()); // Protects headers
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'https://cafe-relish.vercel.app',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true
})); // Allows Next.js to connect
app.use(express.json({ limit: '10kb' })); // Parses JSON & prevents large payload attacks
app.use(mongoSanitize()); // Prevents NoSQL Injection

// ========================
// Database Connection
// ========================
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cafe-relish')
  .then(() => console.log('📦 Connected to MongoDB'))
  .catch(err => console.error('DB Connection Error:', err));

// ========================
// Routes
// ========================

// 1. Authentication Routes (Login / Register)
app.use('/api/auth', authRoutes);

// 2. Product Routes
// GET: Publicly view fresh baked goods
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({ inStock: true });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching fresh baked goods', error });
  }
});

// POST: Add a new baked good (PROTECTED: Logged in AND Admin)
app.post('/api/products', protect, adminOnly, async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, inStock, quantity } = req.body;

    // Validate required fields
    if (!name || !description || !price) {
      return res.status(400).json({ message: 'Name, description, and price are required.' });
    }

    const newProduct = new Product({ 
      name, 
      description, 
      price, 
      category: category || 'Bread',
      imageUrl: imageUrl || '',
      quantity: quantity || 10,
      inStock: inStock !== undefined ? inStock : true
    });

    const savedProduct = await newProduct.save();
    res.status(201).json({ success: true, product: savedProduct, message: 'Product added successfully!' });

  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ success: false, message: 'Error adding new product', error: error.message });
  }
});


// 3. Order Routes
// POST: Create a new order (PROTECTED: Must be logged in)
app.post('/api/orders', protect, async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, address, city, zipCode, items, totalAmount, paymentMethod, paymentStatus, orderType, tableNumber } = req.body;

    // Validate required fields
    if (!customerName || !customerEmail || !address || !city || !zipCode || !items || !totalAmount) {
      return res.status(400).json({ message: 'Missing required order fields' });
    }

    // Calculate loyalty points (1 point per dollar spent)
    const loyaltyPointsEarned = Math.floor(totalAmount);

    // Create new order
    const newOrder = new Order({
      userId: req.user._id,
      customerName,
      customerEmail,
      customerPhone: customerPhone || '',
      address,
      city,
      zipCode,
      items,
      totalAmount,
      loyaltyPointsEarned,
      paymentStatus: paymentStatus || 'completed',
      paymentMethod: paymentMethod || 'card',
      orderStatus: 'pending',
      orderType: orderType || 'delivery',
      tableNumber: tableNumber || null,
    });

    const savedOrder = await newOrder.save();

    // Add loyalty points to user
    const user = await User.findById(req.user._id);
    if (user) {
      user.loyaltyPoints = (user.loyaltyPoints || 0) + loyaltyPointsEarned;
      await user.save();
    }

    res.status(201).json({ 
      success: true, 
      order: savedOrder,
      message: `Order created! You earned ${loyaltyPointsEarned} loyalty points.`
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ message: 'Error creating order', error });
  }
});

// GET: Fetch user's orders (PROTECTED: Must be logged in)
app.get('/api/orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Error fetching orders', error });
  }
});

// GET: Fetch user profile with loyalty points (PROTECTED: Must be logged in)
app.get('/api/user/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Error fetching user profile', error });
  }
});

// ========================
// ADMIN ROUTES (PROTECTED: Admin Only)
// ========================

// GET: Fetch all orders (ADMIN ONLY)
app.get('/api/admin/orders', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Error fetching all orders:', error);
    res.status(500).json({ message: 'Error fetching orders', error });
  }
});

// PATCH: Update order status (ADMIN ONLY)
app.patch('/api/admin/orders/:id', protect, adminOnly, async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    
    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus, updatedAt: Date.now() },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ success: true, order: updatedOrder });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ message: 'Error updating order', error });
  }
});

// GET: Fetch all products with inventory (ADMIN ONLY)
app.get('/api/admin/inventory', protect, adminOnly, async (req, res) => {
  try {
    const products = await Product.find().sort({ category: 1 });
    res.status(200).json({ success: true, products });
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ message: 'Error fetching inventory', error });
  }
});

// PATCH: Update product quantity/stock (ADMIN ONLY)
app.patch('/api/admin/products/:id/stock', protect, adminOnly, async (req, res) => {
  try {
    const { quantity } = req.body;

    if (quantity < 0) {
      return res.status(400).json({ message: 'Quantity cannot be negative' });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { 
        quantity,
        inStock: quantity > 0,
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ success: true, product: updatedProduct });
  } catch (error) {
    console.error('Error updating product stock:', error);
    res.status(500).json({ message: 'Error updating stock', error });
  }
});

// PATCH: Update product details (ADMIN ONLY)
app.patch('/api/admin/products/:id', protect, adminOnly, async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, quantity } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (price) updateData.price = price;
    if (category) updateData.category = category;
    if (imageUrl) updateData.imageUrl = imageUrl;
    if (quantity !== undefined) {
      updateData.quantity = quantity;
      updateData.inStock = quantity > 0;
    }
    updateData.updatedAt = Date.now();

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ success: true, product: updatedProduct });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Error updating product', error });
  }
});

// DELETE: Delete a product (ADMIN ONLY)
app.delete('/api/admin/products/:id', protect, adminOnly, async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ success: true, message: 'Product deleted' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Error deleting product', error });
  }
});

// GET: Admin dashboard stats (ADMIN ONLY)
app.get('/api/admin/stats', protect, adminOnly, async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const pendingOrders = await Order.countDocuments({ orderStatus: 'pending' });
    const lowStockProducts = await Product.find({ quantity: { $lt: 5 } });

    res.status(200).json({
      success: true,
      stats: {
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        pendingOrders,
        lowStockProducts: lowStockProducts.length,
        allLowStockProducts: lowStockProducts
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ message: 'Error fetching stats', error });
  }
});

// ========================
// Start Server
// ========================
app.listen(PORT, () => {
  console.log(`🚀 Bakery API running on http://localhost:${PORT}`);
});