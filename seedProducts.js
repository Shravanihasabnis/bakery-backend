import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cafe-relish';

const products = [
  // Continental - Omelettes
  { name: 'Egg White Omelette', description: 'Served with white/brown bread.', price: 139, category: 'Continental', imageUrl: 'https://www.carriesexperimentalkitchen.com/wp-content/uploads/2019/05/Spinach.-Mushroom-Havarti-Egg-White-Omelette-2-500x375.jpg', inStock: true },
  { name: 'Masala Omelette', description: 'Served with white/brown bread.', price: 139, category: 'Continental', imageUrl: 'https://i.guim.co.uk/img/media/352fcb591bc9fd92f97f51913724b0530bebe3e5/0_2429_3567_2139/master/3567.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=f5872b12dae2f74cdc36b74bcbb16db0', inStock: true },
  { name: 'Mushroom Omelette', description: 'Served with white/brown bread.', price: 189, category: 'Continental', imageUrl: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSnWzbAcE9IKfr8QZyGhFI3bDeo0o1gcTY68H5AlABNknMX9D3D', inStock: true },
  
  // Quick Bites
  { name: 'Garlic Bread', description: 'Crispy toasted garlic bread.', price: 129, category: 'Quick Bites', imageUrl: 'https://www.foodnetwork.com/content/dam/images/food/fullset/2015/5/28/2/TM1A14F_Garlic-Bread_s4x3.jpg', inStock: true },
  { name: 'Cheese Garlic Bread', description: 'Toasted garlic bread topped with melted cheese.', price: 149, category: 'Quick Bites', imageUrl: 'https://daenskitchen.com/wp-content/uploads/2023/05/Zuk6PuIC.jpeg', inStock: true },
  { name: 'Potato Wedges', description: 'Crispy seasoned potato wedges.', price: 169, category: 'Quick Bites', imageUrl: 'https://healthyfitnessmeals.com/wp-content/uploads/2025/06/parmesan-potato-wedges-01.jpg', inStock: true },
  
  // Pizzas
  { name: 'Margherita Pizza', description: 'Classic margherita with fresh mozzarella cheese, tomatoes & fresh basil. (8 inches)', price: 269, category: 'Pizzas', imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop', inStock: true },
  { name: 'Relish Own Special Pizza', description: 'Bell peppers, onions, mushrooms, cottage cheese & Italian seasoning. (8 inches)', price: 299, category: 'Pizzas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU7CP5opeqLGvMtAc5X2iAvQNwHUiuu-A7Sw&s', inStock: true },
  
  // Pastas
  { name: 'Veg Arrabbiata', description: 'Bell pepper, zucchini in a spicy arrabbiata.', price: 209, category: 'Pastas', imageUrl: 'https://www.recipetineats.com/tachyon/2023/10/Penne-Arrabbiata-4.jpg', inStock: true },
  { name: 'Alfredo Pasta', description: 'Zucchini, bell peppers, sautéed mushrooms tossed with creamy cheese sauce.', price: 209, category: 'Pastas', imageUrl: 'https://www.sharmispassions.com/wp-content/uploads/2015/12/alfredopasta2.jpg', inStock: true },
  
  // Burgers
  { name: 'Veggie Burger', description: 'Burger stuffed with deep fried crispy veggie burger patty.', price: 129, category: 'Burgers', imageUrl: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=800&auto=format&fit=crop', inStock: true },
  { name: 'Chicken Tikki Burger', description: 'Burger filled with spiced chicken minced patty.', price: 179, category: 'Burgers', imageUrl: 'https://c.ndtvimg.com/2023-04/kqvjhc_burger_625x300_02_April_23.jpg?im=FaceCrop,algorithm=dnn,width=384,height=384', inStock: true },
  
  // Rolls & Sandwiches
  { name: 'Veggie Sub', description: 'Sandwich with crispy veg patty, tomato, onion, cucumber mayo spread.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop', inStock: true },
  { name: 'Egg Omelette Roll', description: 'Egg roll stuffed with vegetables & green chutney.', price: 139, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop', inStock: true },
  
  // Hot Beverages
  { name: 'Cappuccino', description: 'Freshly ground espresso with velvety steamed milk.', price: 99, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop', inStock: true },
  { name: 'Café Latte', description: 'Smooth espresso with steamed milk.', price: 109, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop', inStock: true },
  { name: 'Hot Chocolate', description: 'Rich and creamy hot chocolate — like a liquid Candy Bar.', price: 149, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1542990253-a781e04e6be3?q=80&w=800&auto=format&fit=crop', inStock: true },
  
  // Cold Beverages
  { name: 'Cold Coffee', description: 'Classic cold coffee — chilling, refreshing & has that perfect kick of coffee.', price: 149, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop', inStock: true },
  { name: 'Mango/Vanilla/Chocolate/Strawberry Milkshake', description: 'Classic milkshakes in your favourite flavour.', price: 149, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop', inStock: true },
  { name: 'Virgin Mojito', description: 'Classic virgin mojito with fresh lime & mint.', price: 129, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop', inStock: true },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('📦 Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');

    // Insert new products
    const savedProducts = await Product.insertMany(products);
    console.log(`✅ Successfully added ${savedProducts.length} products to the database!`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
