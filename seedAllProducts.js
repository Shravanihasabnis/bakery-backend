import mongoose from 'mongoose';
import Product from './models/Product.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cafe-relish';

const allProducts = [
  // Continental
  { name: 'Egg White Omelette', description: 'Served with white/brown bread.', price: 139, category: 'Continental', imageUrl: 'https://www.carriesexperimentalkitchen.com/wp-content/uploads/2019/05/Spinach.-Mushroom-Havarti-Egg-White-Omelette-2-500x375.jpg', quantity: 10, inStock: true },
  { name: 'Masala Omelette', description: 'Served with white/brown bread.', price: 139, category: 'Continental', imageUrl: 'https://i.guim.co.uk/img/media/352fcb591bc9fd92f97f51913724b0530bebe3e5/0_2429_3567_2139/master/3567.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=f5872b12dae2f74cdc36b74bcbb16db0', quantity: 10, inStock: true },
  { name: 'Mushroom Omelette', description: 'Served with white/brown bread.', price: 189, category: 'Continental', imageUrl: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSnWzbAcE9IKfr8QZyGhFI3bDeo0o1gcTY68H5AlABNknMX9D3D', quantity: 10, inStock: true },
  { name: 'Scrambled Eggs', description: 'Served with white/brown bread.', price: 189, category: 'Continental', imageUrl: 'https://www.simplyrecipes.com/thmb/SdZJwNuiS6Psj5Rs1ugYBpaMqV8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2018__06__Scrambled-Eggs-2-ee4ddb21d1654bc699f5f957df7fd363.jpg', quantity: 10, inStock: true },
  { name: 'Cheese Omelette', description: 'Served with white/brown bread.', price: 189, category: 'Continental', imageUrl: 'https://sweetysalado.com/wp-content/uploads/2019/03/Omelette-SyS3-1440x2160.jpg', quantity: 10, inStock: true },
  { name: 'Butter Bhurji Pav', description: 'Classic buttery egg bhurji with pav.', price: 149, category: 'Continental', imageUrl: 'https://i.ytimg.com/vi/EcJ3JixXIYw/maxresdefault.jpg', quantity: 10, inStock: true },
  { name: 'Bhurji Pav', description: 'Spiced egg bhurji served with pav.', price: 139, category: 'Continental', imageUrl: 'https://i.ytimg.com/vi/EcJ3JixXIYw/maxresdefault.jpg', quantity: 10, inStock: true },
  { name: 'Paneer Bhurji Pav', description: 'Crumbled spiced paneer served with pav.', price: 129, category: 'Continental', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThAqMns5dOwZoRaEjgZtOQ45xlRa3SpCA91w&s', quantity: 10, inStock: true },
  { name: 'Bhuna Kheema Pav', description: 'Slow-cooked minced meat served with pav.', price: 189, category: 'Continental', imageUrl: 'https://www.yummefy.com/uploads/13366ec736.jpg', quantity: 10, inStock: true },
  { name: 'Kheema Masala Pav', description: 'Spicy minced meat masala with pav.', price: 209, category: 'Continental', imageUrl: 'https://www.yummefy.com/uploads/13297e67c2.jpg', quantity: 10, inStock: true },
  { name: 'Classic Caesar Salad', description: 'Roasted bell peppers, black olives, lettuce, tossed in caesar dressing & topped with croutons.', price: 319, category: 'Continental', imageUrl: 'https://www.allrecipes.com/thmb/mXZ0Tulwn3x9_YB_ZbkiTveDYFE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/229063-Classic-Restaurant-Caesar-Salad-ddmfs-4x3-231-89bafa5e54dd4a8c933cf2a5f9f12a6f.jpg', quantity: 10, inStock: true },
  { name: 'Classic Chicken Caesar Salad', description: 'Chicken, roasted bell peppers, black olives, lettuce, tossed in caesar dressing & topped with croutons.', price: 339, category: 'Continental', imageUrl: 'https://images.immediate.co.uk/production/volatile/sites/30/2020/08/recipe-image-legacy-id-327831_11-3524329.jpg', quantity: 10, inStock: true },
  { name: 'Healthy Fruit Bowl', description: 'Fresh seasonal fruits served chilled.', price: 199, category: 'Continental', imageUrl: 'https://www.refreshmyhealth.com/wp-content/uploads/2022/05/colorful-real-deal-raw-fruit-bowl-vegan-low-carb-dessert_122-main_img_9401.jpg', quantity: 10, inStock: true },
  { name: 'Greek Salad', description: 'Cucumber, red onions, bell peppers, cherry tomatoes, olives & lettuce tossed in Greek salad dressing.', price: 289, category: 'Continental', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd0L5RasJVwlGsdfqMuhbGcEiWqrxYXvVxPA&s', quantity: 10, inStock: true },
  { name: 'Roasted Chicken Salad', description: 'Slow roasted chicken tossed in homemade honey mustard dressing with lettuce, red onions, cherry tomatoes, bell peppers & black olives.', price: 349, category: 'Continental', imageUrl: 'https://www.crunchycreamysweet.com/wp-content/uploads/2018/06/easy-grilled-chicken-salad-1.jpg', quantity: 10, inStock: true },

  // Quick Bites (20 items)
  { name: 'Garlic Bread', description: 'Crispy toasted garlic bread.', price: 129, category: 'Quick Bites', imageUrl: 'https://www.foodnetwork.com/content/dam/images/food/fullset/2015/5/28/2/TM1A14F_Garlic-Bread_s4x3.jpg', quantity: 10, inStock: true },
  { name: 'Cheese Garlic Bread', description: 'Toasted garlic bread topped with melted cheese.', price: 149, category: 'Quick Bites', imageUrl: 'https://daenskitchen.com/wp-content/uploads/2023/05/Zuk6PuIC.jpeg', quantity: 10, inStock: true },
  { name: 'Corn Cheese Chilli Toast', description: 'Toasted bread loaded with corn, cheese and chilli.', price: 159, category: 'Quick Bites', imageUrl: 'https://www.oetker.in/assets/recipes/assets/eefae55e1446459b81ebebc439781840/1272x764/cheese-and-corn-toast.webp', quantity: 10, inStock: true },
  { name: 'Potato Wedges', description: 'Crispy seasoned potato wedges.', price: 169, category: 'Quick Bites', imageUrl: 'https://healthyfitnessmeals.com/wp-content/uploads/2025/06/parmesan-potato-wedges-01.jpg', quantity: 10, inStock: true },
  { name: 'Paneer Popcorn', description: 'Served with green chutney flavoured mayo dip.', price: 199, category: 'Quick Bites', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrorP91JX-NyyizaIb1uhXvzNoUqOgQzOYOQ&s', quantity: 10, inStock: true },
  { name: 'Peri Peri Fries', description: 'Crispy fries tossed in peri peri seasoning.', price: 179, category: 'Quick Bites', imageUrl: 'https://cdn.uengage.io/uploads/64261/image-591513-1754044989.jpeg', quantity: 10, inStock: true },
  { name: 'French Fries', description: 'Classic golden crispy fries.', price: 169, category: 'Quick Bites', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPMKc70LuDXkv6OvDOeN2dFy3P6cOpXAS47g&s', quantity: 10, inStock: true },
  { name: 'Chessy Fries', description: 'Fries loaded with melted cheese.', price: 199, category: 'Quick Bites', imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Classic Nachos', description: 'Crunchy nachos served with dips.', price: 179, category: 'Quick Bites', imageUrl: 'https://img.taste.com.au/LatixaDk/taste/2017/01/classic-nachos_1980x1320-120196-1.jpg', quantity: 10, inStock: true },
  { name: 'Mexican Nachos Platter', description: 'Loaded nachos with toppings and dips.', price: 189, category: 'Quick Bites', imageUrl: 'https://png.pngtree.com/png-clipart/20250308/original/pngtree-mexican-nachos-platter-with-cheese-and-veggies-png-image_20603744.png', quantity: 10, inStock: true },
  { name: 'Chole Bhature Bomb', description: 'Spiced chickpea curry served with fluffy bhature.', price: 159, category: 'Quick Bites', imageUrl: 'https://media-cdn.tripadvisor.com/media/photo-s/11/1e/3e/b8/chole-bhature-bomb.jpg', quantity: 10, inStock: true },
  { name: 'Onion Rings', description: 'Crispy fried onion rings tossed in peri peri powder, served with green chutney flavoured mayo dip.', price: 159, category: 'Quick Bites', imageUrl: 'https://b2958125.smushcdn.com/2958125/wp-content/uploads/popcorn-chicken-recipe-baked-1.jpg?lossy=1&strip=1&webp=1', quantity: 10, inStock: true },
  { name: 'Veg Quesadillas', description: 'Toasted & stuffed with tasty cheese, peppers, capsicum, mushrooms & onions. Served with sour cream & tomato salsa.', price: 159, category: 'Quick Bites', imageUrl: 'https://field-fare.com/wp-content/uploads/2021/08/Jumbo_Fish_Finger_hero-1.jpg', quantity: 10, inStock: true },
  { name: 'Chicken Popcorn', description: 'Spicy chicken popcorn bites served with green chutney flavoured mayo dip.', price: 199, category: 'Quick Bites', imageUrl: 'https://eatwithclarity.com/wp-content/uploads/2022/01/air-fryer-buffalo-popcorn-chicken-4-1.jpg', quantity: 10, inStock: true },
  { name: 'Fish Fingers', description: 'Golden juicy fish fingers served with tangy tartar sauce.', price: 249, category: 'Quick Bites', imageUrl: 'https://static.toiimg.com/thumb/53667625.cms?imgsize=131089&width=800&height=800', quantity: 10, inStock: true },
  { name: 'Chicken Crispy', description: 'Crispy fried chicken bites.', price: 229, category: 'Quick Bites', imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Egg Toasti', description: 'Toasted bread with egg filling.', price: 149, category: 'Quick Bites', imageUrl: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Egg Chaat', description: 'Tangy and spiced egg chaat.', price: 179, category: 'Quick Bites', imageUrl: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Non-Veg Quesadillas', description: 'Toasted & stuffed with tasty chicken, cheese, peppers, capsicum, mushrooms & onions. Served with sour cream & tomato salsa.', price: 189, category: 'Quick Bites', imageUrl: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },

  // Pizzas (9 items)
  { name: 'Relish Own Special Pizza', description: 'Bell peppers, onions, mushrooms, cottage cheese & Italian seasoning. (8 inches)', price: 299, category: 'Pizzas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU7CP5opeqLGvMtAc5X2iAvQNwHUiuu-A7Sw&s', quantity: 10, inStock: true },
  { name: 'Desi Paneer Pizza', description: 'Indian spiced paneer with bell peppers, onions & green chillies. (8 inches)', price: 299, category: 'Pizzas', imageUrl: 'https://static.toiimg.com/thumb/54699659.cms?imgsize=2071173&width=800&height=800', quantity: 10, inStock: true },
  { name: 'Veg Supreme Pizza', description: 'Onions, bell peppers, mushrooms, olives, corn & jalapeños. (8 inches)', price: 309, category: 'Pizzas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaOd-yzw835koYdEr8v0ecT5lvreJgMrz76g&s', quantity: 10, inStock: true },
  { name: 'Margherita Pizza', description: 'Classic margherita with fresh mozzarella cheese, tomatoes & fresh basil. (8 inches)', price: 269, category: 'Pizzas', imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Corn Magic Pizza', description: 'Pizza topped with golden American corn. (8 inches)', price: 259, category: 'Pizzas', imageUrl: 'https://bakesquare.in/wp-content/uploads/2023/04/5qgpBjIyHm4XLzDk1OHleamgDNKt6nbSm-nv73i4k7eDDyq5mh5DV0awva1cF6ptuA5lVCB96VnjN93xLE06qfEebGwnPHwKwpNh.jpg', quantity: 10, inStock: true },
  { name: 'Chilli Garlic Chicken Pizza', description: 'Spicy shredded chicken, bell peppers & onion. (8 inches)', price: 369, category: 'Pizzas', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Supreme Pizza', description: 'Chicken, onions, bell peppers, mushrooms, olives, corn & jalapeños. (8 inches)', price: 389, category: 'Pizzas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCqnY4J9r0-ud5AtWtyDveeJbfLgq0yTL3DA&s', quantity: 10, inStock: true },
  { name: 'BBQ Chicken Pizza', description: 'Classic BBQ chicken pizza. (8 inches)', price: 389, category: 'Pizzas', imageUrl: 'https://bluebowlrecipes.com/wp-content/uploads/2019/05/barbecue-chicken-pizza-0917.jpg', quantity: 10, inStock: true },
  { name: 'Chicken Tikka Pizza', description: 'Pizza topped with Indian spiced chicken tikka. (8 inches)', price: 349, category: 'Pizzas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiqDWN7g1CINLfA9WKEbS8Q4HzDEmstMfjgw&s', quantity: 10, inStock: true },

  // Pastas (8 items)
  { name: 'Relish Mixed Sauce Pasta', description: 'Mixed bell pepper & zucchini tossed in chef\'s special sauce.', price: 229, category: 'Pastas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvnTh-iYRKZZDF8v8iX52C9PRxC1gVGaPiRQ&s', quantity: 10, inStock: true },
  { name: 'Veg Arrabbiata', description: 'Bell pepper, zucchini in a spicy arrabbiata.', price: 209, category: 'Pastas', imageUrl: 'https://www.recipetineats.com/tachyon/2023/10/Penne-Arrabbiata-4.jpg', quantity: 10, inStock: true },
  { name: 'Veg Aglio E Olio Pasta', description: 'Spaghetti, bell peppers, olives, tossed with chilli garlic olive oil.', price: 239, category: 'Pastas', imageUrl: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Alfredo Pasta', description: 'Zucchini, bell peppers, sautéed mushrooms tossed with creamy cheese sauce.', price: 209, category: 'Pastas', imageUrl: 'https://www.sharmispassions.com/wp-content/uploads/2015/12/alfredopasta2.jpg', quantity: 10, inStock: true },
  { name: 'Relish Chicken Pink Pasta', description: 'Chicken, bell peppers & zucchini tossed in chef\'s special sauce.', price: 299, category: 'Pastas', imageUrl: 'https://i.ytimg.com/vi/Uezy12Sw3Fc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA5X0RXKIo_DvG-AEXY-NZtCSO-XQ', quantity: 10, inStock: true },
  { name: 'Chicken Arrabbiata Pasta', description: 'Chicken, bell peppers, zucchini in a spicy arrabbiata.', price: 229, category: 'Pastas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzteRKUvnceGMRDfOo3PqQOW-rNcYOoijSnA&s', quantity: 10, inStock: true },
  { name: 'Chicken Aglio E Olio Pasta', description: 'Spaghetti, chicken, bell peppers, olives, tossed with chilli garlic olive oil.', price: 249, category: 'Pastas', imageUrl: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Alfredo Pasta', description: 'Chicken, zucchini, bell peppers & sautéed mushrooms tossed with creamy cheese sauce.', price: 229, category: 'Pastas', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5EuVYEm22v_-iy2vFQ-4niAT7Dk4uzs_CYA&sp', quantity: 10, inStock: true },

  // Burgers (7 items)
  { name: 'BBQ Chicken Steak Burger', description: 'Burger filled with barbeque chicken steak.', price: 199, category: 'Burgers', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Tikki Burger', description: 'Burger filled with spiced chicken minced patty.', price: 179, category: 'Burgers', imageUrl: 'https://c.ndtvimg.com/2023-04/kqvjhc_burger_625x300_02_April_23.jpg?im=FaceCrop,algorithm=dnn,width=384,height=384', quantity: 10, inStock: true },
  { name: 'Herb Chilli Chicken Burger', description: 'Burger filled with a deep-fried, herb-marinated chicken patty.', price: 169, category: 'Burgers', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBNm2kGAWMqKGcO-ZQf9dBeIfcCPixATQqYw&s', quantity: 10, inStock: true },
  { name: 'Spicy Chicken Grilled Burger', description: 'Burger stuffed with grilled spicy chicken patty.', price: 169, category: 'Burgers', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8ytB7Anmn0GM1gQwPBjZo6rJn-fL_JXLY8A&s', quantity: 10, inStock: true },
  { name: 'Veggie Burger', description: 'Burger stuffed with deep fried crispy veggie burger patty.', price: 129, category: 'Burgers', imageUrl: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Peri Peri Paneer Burger', description: 'Flame-grilled paneer marinated in zesty peri peri sauce, topped with fresh lettuce, juicy tomatoes, and tangy mayo, served on a toasted sesame seed bun.', price: 169, category: 'Burgers', imageUrl: 'https://experteatshub.com/wp-content/uploads/2025/02/Peri-Peri-Paneer-Burger-1.jpg', quantity: 10, inStock: true },
  { name: 'Herb Chilli Potato Burger', description: 'Burger stuffed with deep fried chilli potato patty.', price: 139, category: 'Burgers', imageUrl: 'https://hyfunfoods.com/wp-content/uploads/2024/05/Kings-Patty-1.png', quantity: 10, inStock: true },

  // Rolls & Sandwiches (17 items)
  { name: 'Veggie Sub', description: 'Sandwich with crispy veg patty, tomato, onion, cucumber mayo spread.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chowpatty Club Sandwich', description: 'Mumbai chowpatty classic double deck sandwich with coleslaw, cucumber, tomato & cheese.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1481070414801-51fd732d7184?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Paneer Pakoda Sandwich', description: 'Mumbai\'s famous Crawford Market sandwich made with chutney mayo & crispy fried paneer pakoda.', price: 229, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1578582494385-ba91063ce3f3?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Paneer Tikka Sandwich', description: 'Sandwich stuffed with Indian spiced paneer tikka masala.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://i0.wp.com/kalimirchbysmita.com/wp-content/uploads/2018/10/Paneer-Tikka-Sandwich-Insta-02.jpg?resize=1537%2C1024', quantity: 10, inStock: true },
  { name: 'Spicy Paneer Roll', description: 'House-made spicy paneer in Indian rolled layers.', price: 199, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Veg Crispy Roll', description: 'Deep fried crispy roll stuffed with veggies.', price: 149, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Paneer Tikka Roll', description: 'Roll stuffed with Indian spiced paneer & lachha onion.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://spicecravings.com/wp-content/uploads/2020/12/Paneer-kathi-Roll-Featured-1.jpg', quantity: 10, inStock: true },
  { name: 'Chilli Coriander Cheese', description: 'Cheese, tomato, onion, green chilli, onion & coriander stuffed grilled sandwich.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Spicy Chicken Sub', description: 'Minced chicken patty sandwich served with tomato, onion, cucumber and mayo spread.', price: 289, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1511689915661-18d3d14f6d7f?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Junglee', description: 'Classic chicken sandwich with coriander, green chilli, onion & mayonnaise sauce.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://img-cdn.publive.online/fit-in/1200x675/sanjeev-kapoor/media/post_banners/8356d4a5be77cdf9c9b65ffe67ca812bc03e1bcd722675f3b6222181cc6eed6f.jpg', quantity: 10, inStock: true },
  { name: 'Chicken Tikka Sandwich', description: 'Sandwich stuffed with Indian spiced chicken tikka masala.', price: 229, category: 'Rolls & Sandwiches', imageUrl: 'https://theobroma.in/cdn/shop/files/HIGH-RES_Chicken_Tikka_Sandwich_-_Square_1.jpg?v=1710549168', quantity: 10, inStock: true },
  { name: 'Chicken Club House', description: 'Double decker sandwich with chicken slaw, cucumber, tomato & cheese.', price: 299, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1448895917951-a1b0d20e5ffb?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Egg Omelette Roll', description: 'Egg roll stuffed with vegetables & green chutney.', price: 139, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Cheesy Omelette Roll', description: 'Egg roll stuffed with vegetables, green chutney & cheese.', price: 189, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Tikka Roll', description: 'Roll stuffed with Indian spiced chicken & lachha onion.', price: 249, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd93a1d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Schezwan Roll', description: 'Roll stuffed with schezwan chicken.', price: 229, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Cafe Relish Special Non-Veg Roll', description: 'Double chicken & double omelette.', price: 279, category: 'Rolls & Sandwiches', imageUrl: 'https://images.unsplash.com/photo-1560312570-1f0db3445b07?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },

  // Chinese & Sizzler (24 items)
  { name: 'Veg Manchow Soup', description: 'Classic veg manchow soup.', price: 109, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1640190234905-8edc0b8d0afd?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Veg Sweet Corn Soup', description: 'Creamy sweet corn soup.', price: 109, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1514432324607-2e467f4af445?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Burnt Garlic Clear Soup', description: 'Aromatic burnt garlic clear soup.', price: 109, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Manchow Soup', description: 'Classic chicken manchow soup.', price: 129, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Sweet Corn Soup', description: 'Chicken sweet corn soup.', price: 129, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Burnt Garlic Soup', description: 'Chicken burnt garlic clear soup.', price: 129, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Veg Manchurian Dry', description: 'Crispy veg manchurian in dry style.', price: 229, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Paneer Chilli', description: 'Stir-fried paneer with peppers & chilli sauce.', price: 239, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1609337845953-71156c1d3236?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Veg Spring Roll', description: 'Crispy fried vegetable spring rolls.', price: 189, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Manchurian Dry', description: 'Crispy chicken manchurian in dry style.', price: 249, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1603894521222-e1f2f172e95d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Kung Pao Chicken', description: 'Stir-fried chicken with peanuts in kung pao sauce.', price: 259, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1526082927589-2b088b432434?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Spring Roll', description: 'Crispy fried chicken spring rolls.', price: 209, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1585238341710-4b187f3a0b85?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Chilli', description: 'Stir-fried chicken with peppers & chilli sauce.', price: 209, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1585518499847-d5e7297c29bc?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Lollipop', description: 'Fried chicken lollipops in spiced batter.', price: 199, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Fried Rice', description: 'Classic wok-tossed chicken fried rice.', price: 189, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Schezwan Rice', description: 'Spicy schezwan chicken fried rice.', price: 229, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1533619274400-60768fc0ac36?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Chicken Hakka Noodles', description: 'Wok-tossed chicken hakka noodles.', price: 209, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Veg Hakka Noodles', description: 'Wok-tossed veg hakka noodles.', price: 179, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1612874742237-415ba2a8edd8?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Veg Fried Rice', description: 'Classic wok-tossed veg fried rice.', price: 179, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Mix Veggie Steak Sizzler', description: 'Sizzling veggie steak with choice of sauce & fries.', price: 299, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Cottage Cheese Steak Sizzler', description: 'Sizzling cottage cheese steak with choice of sauce & fries.', price: 329, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1568050862892-86f9e9bbb368?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Herb Garlic Chicken Sizzler', description: 'Sizzling herb garlic chicken with choice of sauce & fries.', price: 349, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1529521253525-ed45755aa613?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Blackened Spiced Chicken Sizzler', description: 'Sizzling blackened spiced chicken with choice of sauce & fries.', price: 349, category: 'Chinese & Sizzler', imageUrl: 'https://images.unsplash.com/photo-1634363444774-f8be0a6a0e35?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },

  // Hot Beverages (13 items)
  { name: 'Cappuccino', description: 'Freshly ground espresso with velvety steamed milk.', price: 99, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Café Latte', description: 'Smooth espresso with steamed milk.', price: 109, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Flat White', description: 'Ristretto shot with silky steamed milk.', price: 119, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1561882468-9110d70d56a8?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Americano', description: 'Espresso shot with hot water.', price: 99, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Café Mocha', description: 'Espresso with chocolate and steamed milk.', price: 139, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1578014175626-cb342b27b155?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Espresso', description: 'Short & strong coffee, served black.', price: 99, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e6a86eac1?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Hot Chocolate', description: 'Rich and creamy hot chocolate — like a liquid Candy Bar.', price: 149, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1542990253-a781e04e6be3?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Nutella Hot Chocolate', description: 'Rich & smooth hot chocolate with almonds, melted Nutella & milk for a creamy textured drink.', price: 199, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1578014175626-cb342b27b155?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Cafe Relish Special Tea', description: 'Signature house tea blend.', price: 99, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1594944566174-ff8a3760d4af?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'English Breakfast Tea', description: 'High grown Assam tea leaves, Ceylon tea, Nepal and a dash of South Indian tea.', price: 119, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1597318016557-f04fc11d69c5?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Punjabi Chai', description: 'Sweet spicy fruity flavour with black tea, citrus peel, rose petals, almonds, cloves, cardamom, vanilla & flavourings.', price: 119, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1605787325319-f9da122a2523?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Lemon Tea with Peel', description: 'Flavoured with lemon fragrance & intensified with dried lemon peel.', price: 119, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1581320267005-ac78e39cb52d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Lemongrass Ginger Tea', description: 'Fine leaf green tea, dried lemongrass leaves, stinging nettle, dried ginger pieces.', price: 119, category: 'Hot Beverages', imageUrl: 'https://images.unsplash.com/photo-1597299860302-d21c9f92c7e8?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },

  // Cold Beverages (22 items)
  { name: 'Cold Coffee', description: 'Classic cold coffee — chilling, refreshing & has that perfect kick of coffee.', price: 149, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Cold Mocha', description: 'Cold, chocolatey, creamy with a coffee base.', price: 159, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1578014175626-cb342b27b155?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Iced Cold Coffee', description: 'Refreshing iced cold coffee.', price: 99, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Caramel Biscotti Shake', description: 'Blend of nutty biscotties, caramel sauce, rich vanilla and milk for an indulgent season shake.', price: 219, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Oreo D\'Latte', description: 'Rich creamy vanilla ice-cream dosed with oreo cookie, blended with fresh espresso.', price: 219, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561482?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Premium Berry Shake', description: 'Rich & creamy shake with a tempting mixture of rich vanilla & premium berries pulp. Choice of Strawberry/Blueberry/Mixed Berry.', price: 219, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1590621311519-5f2ffe4f7f4f?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Healthy Nutty Shake', description: 'Almond & cashew blended with fresh dates to boost your energy.', price: 219, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1590606882980-c5b03e7cc7db?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Triple Chocó Chunk Brownie', description: 'Chocó walnut brownie dipped in chocolate fudge & blended with rich vanilla & fresh espresso.', price: 269, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1578014175626-cb342b27b155?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Mango/Vanilla/Chocolate/Strawberry Milkshake', description: 'Classic milkshakes in your favourite flavour.', price: 149, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1610080876061-7d2bf1abcbf1?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Watermelon Mojito', description: 'Refreshing watermelon mojito.', price: 149, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1595524677697-a4e6a7bfe20e?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Virgin Mojito', description: 'Classic virgin mojito with fresh lime & mint.', price: 129, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Blue Lagoon Bliss', description: 'A refreshing non-alcoholic mocktail with tangy blue curaçao syrup & a splash of soda, topped with fresh lime & mint.', price: 149, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1614707267537-b85faf00021d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Virgin Sangria', description: 'Vibrant non-alcoholic sangria bursting with fresh fruits, blended with fruit juices & a hint of sparkling water.', price: 179, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd93a1d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Homemade Lemonade', description: 'Fresh homemade lemonade.', price: 89, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Lemon Iced Tea', description: 'Chilled lemon iced tea.', price: 99, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Peach Iced Tea', description: 'Chilled peach iced tea.', price: 119, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1586190251875-a0e8e0e0c6d5?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Fresh Lime Fizzer', description: 'Sparkling fresh lime fizzer.', price: 99, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1624442909046-8a9e6f65de7d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Green Apple Fizzer', description: 'Sparkling green apple fizzer.', price: 119, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1622544294522-7ff7fae6cff7?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Mosambi Juice', description: 'Fresh squeezed sweet lime juice.', price: 109, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Orange Juice', description: 'Freshly squeezed orange juice.', price: 119, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Watermelon Juice', description: 'Fresh watermelon juice.', price: 99, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1613090471037-218bc4da0d9d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Pineapple Juice', description: 'Fresh pineapple juice.', price: 99, category: 'Cold Beverages', imageUrl: 'https://images.unsplash.com/photo-1616179532395-eadbde276a12?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },

  // Pop'n'Sip (8 items)
  { name: 'Nutty Taro Milk Tea', description: 'Creamy taro milk bubble tea with fruit bursting boba\'s.', price: 199, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Green Melon Milk Tea', description: 'Green melon flavoured milk bubble tea with boba\'s.', price: 199, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1623433888591-40985361ae4d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Coffee Mocha Milk Tea', description: 'Coffee mocha flavoured milk bubble tea with boba\'s.', price: 199, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1578014175626-cb342b27b155?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Thai Milk Tea', description: 'Classic Thai milk bubble tea with boba\'s.', price: 199, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1626855415821-87eddbc01b24?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Mango & Peach Fruit Tea', description: 'Fruity mango & peach bubble tea with boba\'s.', price: 199, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1595524677697-a4e6a7bfe20e?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Peach Passion Iced Tea', description: 'Peach passion iced tea with boba\'s.', price: 149, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Lychee Iced Tea', description: 'Lychee iced tea with boba\'s.', price: 149, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1592978181577-8fae1d6f8f5e?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
  { name: 'Grape Iced Tea', description: 'Grape iced tea with boba\'s.', price: 149, category: 'Pop\'n\'Sip', imageUrl: 'https://images.unsplash.com/photo-1614707267537-b85faf00021d?q=80&w=800&auto=format&fit=crop', quantity: 10, inStock: true },
];

async function seedAllProducts() {
  try {
    await mongoose.connect(MONGO_URI);

    console.log('Connected to MongoDB!');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert all products
    const result = await Product.insertMany(allProducts);
    console.log(`✅ Successfully seeded ${result.length} products to the database!`);

    // Show count by category
    const categories = [
      'Continental',
      'Quick Bites',
      'Pizzas',
      'Pastas',
      'Burgers',
      'Rolls & Sandwiches',
      'Chinese & Sizzler',
      'Hot Beverages',
      'Cold Beverages',
      'Pop\'n\'Sip'
    ];

    console.log('\n📊 Products by category:');
    for (const cat of categories) {
      const count = await Product.countDocuments({ category: cat });
      console.log(`   ${cat}: ${count}`);
    }

    const total = await Product.countDocuments();
    console.log(`\n🎉 Total products: ${total}`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

seedAllProducts();
