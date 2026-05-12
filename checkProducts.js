import mongoose from 'mongoose';
import Product from './models/Product.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cafe-relish';

(async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB!');

    const count = await Product.countDocuments({});
    console.log(`Total products in database: ${count}`);

    const products = await Product.find({}).limit(5);
    console.log('\nFirst 5 products:');
    products.forEach(p => {
      console.log(`- ${p.name} (${p.category}) - ₹${p.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();
