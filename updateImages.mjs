// updateImages.mjs
// Run with: node updateImages.mjs

import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'your_mongodb_atlas_uri_here';

const updatedImages = [
  { name: 'Veggie Sub',                        imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop' },
  { name: 'Chowpatty Club Sandwich',           imageUrl: 'https://content.jdmagicbox.com/comp/def_content_category/quick-bites-outlets/545d7fe32b-quick-bites-outlets-2-t2esh.jpg' },
  { name: 'Paneer Pakoda Sandwich',            imageUrl: 'https://www.mintsrecipes.com/wp-content/uploads/Paneer-Bread-Pakora-Pinterest.jpg' },
  { name: 'Paneer Tikka Sandwich',             imageUrl: 'https://i0.wp.com/kalimirchbysmita.com/wp-content/uploads/2018/10/Paneer-Tikka-Sandwich-Insta-02.jpg?resize=1537%2C1024' },
  { name: 'Spicy Paneer Roll',                 imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop' },
  { name: 'Veg Crispy Roll',                   imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs02wWsDBGofyVlNuRee0CcPAqgyj7ToZdJg&s' },
  { name: 'Paneer Tikka Roll',                 imageUrl: 'https://spicecravings.com/wp-content/uploads/2020/12/Paneer-kathi-Roll-Featured-1.jpg' },
  { name: 'Chilli Coriander Cheese',           imageUrl: 'https://www.spiceupthecurry.com/wp-content/uploads/2017/02/chilli-cheese-sandwich-recipe-7-500x375.jpg' },
  { name: 'Spicy Chicken Sub',                 imageUrl: 'https://www.chilipeppermadness.com/wp-content/uploads/2018/07/Grilled-Chicken-Sandwich-Recipe1.jpg' },
  { name: 'Chicken Junglee',                   imageUrl: 'https://img-cdn.publive.online/fit-in/1200x675/sanjeev-kapoor/media/post_banners/8356d4a5be77cdf9c9b65ffe67ca812bc03e1bcd722675f3b6222181cc6eed6f.jpg' },
  { name: 'Chicken Tikka Sandwich',            imageUrl: 'https://theobroma.in/cdn/shop/files/HIGH-RES_Chicken_Tikka_Sandwich_-_Square_1.jpg?v=1710549168' },
  { name: 'Chicken Club House',                imageUrl: 'https://www.budgetbytes.com/wp-content/uploads/2025/02/Chicken-Club-V1.jpg' },
  { name: 'Egg Omelette Roll',                 imageUrl: 'https://images.immediate.co.uk/production/volatile/sites/30/2020/08/mexican-egg-roll-7774590.jpg?quality=90&resize=440,400' },
  { name: 'Cheesy Omelette Roll',              imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhSPgCUKOhcwL4OqZ6T4YI-yMrIDUl6my_ZA&s' },
  { name: 'Chicken Tikka Roll',                imageUrl: 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/chicken_tikka_roll.webp' },
  { name: 'Chicken Schezwan Roll',             imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5Nbl0m74CK2zhiz5UUi3YFC6ZYtfb8a3Jng&s' },
  { name: 'Cafe Relish Special Non-Veg Roll',  imageUrl: 'https://b.zmtcdn.com/data/pictures/chains/2/19281582/cc89478a262167f898fad2aa3cc50f69.png?fit=around|960:500&crop=960:500;*,*' },
  // -- Chinese & Sizzler updates
  { name: 'Veg Manchow Soup', imageUrl: 'https://ranveerbrar.com/wp-content/uploads/2021/02/Manchow-soup_Fotor-scaled.jpg' },
  { name: 'Veg Sweet Corn Soup', imageUrl: 'https://www.funfoodfrolic.com/wp-content/uploads/2020/12/Sweet-Corn-Soup-TThumbnail.jpg' },
  { name: 'Burnt Garlic Clear Soup', imageUrl: 'https://shreedevimelange.com/wp-content/uploads/2023/12/Vegetable-Burnt-Garlic.webp' },
  { name: 'Chicken Manchow Soup', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPb5WedU2b4uEfRvX3arg2n0CP6gySFjzjbA&s' },
  { name: 'Chicken Sweet Corn Soup', imageUrl: 'https://www.maggi.lk/sites/default/files/srh_recipes/21f2b7c2ebc7628c987903ea4a638ee9.jpg' },
  { name: 'Chicken Burnt Garlic Soup', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwJnWyGnnF-7MCOusTnVQ50W55Htv1K0YoKA&s' },
  { name: 'Veg Manchurian Dry', imageUrl: 'https://vegecravings.com/wp-content/uploads/2017/03/veg-manchurian-dry-recipe-step-by-step-instructions-10.jpg' },
  { name: 'Paneer Chilli', imageUrl: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/chilli-paneer-recipe.jpg' },
  { name: 'Veg Spring Roll', imageUrl: 'https://www.kuchpakrahahai.in/wp-content/uploads/2023/08/Vegan-spring-rolls.jpg' },
  { name: 'Chicken Manchurian Dry', imageUrl: 'https://i.ytimg.com/vi/6evWsbgvV_Y/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCQkwxY-IYSO6BwzPO2UZ2RWMzxMQ' },
  { name: 'Kung Pao Chicken', imageUrl: 'https://www.allrecipes.com/thmb/77x4rJvy5T1z_Iyc52NK7pDOkJE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-9027-kung-pao-chicken-ddmfs-4x3-hero-9a10c2277f65472a941d932313caab86.jpg' },
  { name: 'Chicken Spring Roll', imageUrl: 'https://i.ytimg.com/vi/hEQQGxS-ynY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDS9USsKg3YdT-6jJ3WNFNhl4-mWw' },
  { name: 'Chicken Chilli', imageUrl: 'https://images.slurrp.com/prod/recipe_images/transcribe/side%20dish/Chilli_Chicken.webp?impolicy=slurrp-20210601&width=1200&height=675' },
  { name: 'Chicken Lollipop', imageUrl: 'https://www.cafegoldenfeast.com/wp-content/uploads/2025/01/Chicken-Lollipop.jpg' },
  { name: 'Chicken Fried Rice', imageUrl: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?q=80&w=800&auto=format&fit=crop' },
  { name: 'Chicken Schezwan Rice', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPqwpjytBXa0NkE9hKPfb9MHgsM4h8pnfoQQ&s' },
  { name: 'Chicken Hakka Noodles', imageUrl: 'https://www.cubesnjuliennes.com/wp-content/uploads/2020/06/Spicy-Chicken-Hakka-Noodles-Recipe.jpg' },
  { name: 'Veg Hakka Noodles', imageUrl: 'https://www.whiskaffair.com/wp-content/uploads/2020/10/Veg-Hakka-Noodles-2-3.jpg' },
  { name: 'Veg Fried Rice', imageUrl: 'https://cookingfromheart.com/wp-content/uploads/2016/02/Veg-Fried-Rice-4.jpg' },
  { name: 'Mix Veggie Steak Sizzler', imageUrl: 'https://nishitak.com/wp-content/uploads/2011/11/kobe_veg_sizzler.jpg' },
  { name: 'Cottage Cheese Steak Sizzler', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7uxpoVmtUUBo3eu-7WLBBCOWbHEl-Q6skLw&s' },
  { name: 'Herb Garlic Chicken Sizzler', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwqf218N-LHsYSIxNHZ1jgjKZw8waPPRxo6g&s' },
  { name: 'Blackened Spiced Chicken Sizzler', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUXtNT1RmHYgoNwGoliBd5UMC_4VzeohHihg&s' },
  // -- Hot Beverages updates
  { name: 'Cappuccino', imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop' },
  { name: 'Café Latte', imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop' },
  { name: 'Flat White', imageUrl: 'https://methodicalcoffee.com/cdn/shop/articles/Flat_white_sitting_on_a_table_af78d6b5-75ea-4f88-bec7-6505412042f8.jpg?v=1761756646&width=1200' },
  { name: 'Americano', imageUrl: 'https://www.folgerscoffee.com/folgers/recipes/_Hero%20Images/Detail%20Pages/6330/image-thumb__6330__responsive_1534_JPEG/CafeMocha-hero.90a0775f.jpg' },
  { name: 'Café Mocha', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW9PRnzPVTMn_L_JCYVEEVb6NjkrBYgnuDcA&s' },
  { name: 'Espresso', imageUrl: 'https://www.yummytummyaarthi.com/wp-content/uploads/2022/08/hot-chocolate-1.jpeg' },
  { name: 'Hot Chocolate', imageUrl: 'https://lh3.googleusercontent.com/-a7tGq79DY3E/UrdCg_ZAAsI/AAAAAAAEWKY/NpRIlvJY6ZM/s800/nutella-hot-chocolate-13.jpg' },
  { name: 'Nutella Hot Chocolate', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7CRtzX58T81y0csG5rICMhEUkEvr887EzCA&s' },
  { name: 'Cafe Relish Special Tea', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1l4sslcMp_vi6gr5JOG0ib_P3wlose0fbPw&s' },
  { name: 'English Breakfast Tea', imageUrl: 'https://www.ringtons.co.uk/cdn/shop/files/breakfasttea-new-banner-mob.jpg?v=1738751043&width=750' },
  { name: 'Punjabi Chai', imageUrl: 'https://myheartbeets.com/wp-content/uploads/2013/09/masala-chai1.jpg' },
  { name: 'Lemon Tea with Peel', imageUrl: 'https://assets.unileversolutions.com/v1/143930248.png' },
  { name: 'Lemongrass Ginger Tea', imageUrl: 'https://www.throughthefibrofog.com/wp-content/uploads/2023/04/lemongrass-ginger-tea-6.jpg' },
  // -- Cold Beverages updates
  { name: 'Cold Coffee', imageUrl: 'https://instacuppastore.com/cdn/shop/articles/blog-instant-cold-coffee-frothy-cover_d8bc8e93-1b6e-41e3-adda-8721fe5fadca.jpg?v=1775497202&width=1100' },
  { name: 'Iced Cold Coffee', imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop' },
  { name: 'Caramel Biscotti Shake', imageUrl: 'https://gimmethatflavor.com/wp-content/uploads/2021/11/Biscoff-Milkshake-9.jpg' },
  { name: 'Virgin Mojito', imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop' },
  { name: 'Blue Lagoon Bliss', imageUrl: 'https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_600,h_468/DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2025/8/11/c22c2915-87c4-45bd-a7ed-54d80c63437e_image122bd6b3e47baa466bb5b217b820da6146.JPG' },
  { name: 'Virgin Sangria', imageUrl: 'https://www.mysequinedlife.com/wp-content/uploads/2022/07/virgin-sangria-mocktail-1200-square-2.jpg' },
  { name: 'Homemade Lemonade', imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=800&auto=format&fit=crop' },
  { name: 'Lemon Iced Tea', imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop' },
  { name: 'Orange Juice', imageUrl: 'https://sc0.blr1.cdn.digitaloceanspaces.com/article/210728-mdweesnxpu-1764590391.jpg' },
  { name: 'Watermelon Juice', imageUrl: 'https://www.rebootwithjoe.com/wp-content/uploads/2012/05/watermelon-pineapple-juice.jpg' },
  { name: 'Pineapple Juice', imageUrl: 'https://cookathomemom.com/wp-content/uploads/2022/12/Pineapple-Ginger-Juice.jpg' },
  
  { name: 'Nutty Taro Milk Tea', imageUrl: 'https://fullofplants.com/wp-content/uploads/2022/03/creamy-vegan-taro-milk-tea-with-boba-38-1400x2100.jpg' },
  { name: "Green Melon Milk Tea", imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9ZRslEcmQOlLZ8u_QWMwmCtWoNxkW0h7UaA&s' },
  { name: 'Coffee Mocha Milk Tea', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJZgkPgv8TjT1cClTslBMXqmqLYY1ljkjbiA&s' },
  { name: 'Thai Milk Tea', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNwDWDHpz5Uco5FcQuwb8m6EN2T2DnkXp2GQ&s' },
  { name: 'Mango & Peach Fruit Tea', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeaubD3-kprSwNUF_C9l5uabbiVKqw2qFUew&s' },
  { name: 'Peach Passion Iced Tea', imageUrl: 'https://mocktail.net/wp-content/uploads/2022/03/Lychee-Bubble-Tea.jpg' },
  { name: 'Lychee Iced Tea', imageUrl: 'https://www.nestleprofessional.ca/sites/default/files/srh_recipes/a470e04e1c535861255a05b93239878c.png' },
  { name: 'Grape Iced Tea', imageUrl: 'https://st1.photogallery.ind.sh/wp-content/uploads/indiacom/make-delicious-grape-iced-tea-at-home-in-minutes-202503-1742987738.jpg?impolicy=Medium_Widthonly&w=330' },
];

async function updateImages() {
  await mongoose.connect(MONGO_URI);
  console.log('✅ Connected to MongoDB\n');

  const Product = mongoose.connection.collection('products');

  let updated = 0;
  let notFound = 0;

  for (const item of updatedImages) {
    const result = await Product.updateOne(
      { name: item.name },
      { $set: { imageUrl: item.imageUrl, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      console.log(`⚠️  NOT FOUND: "${item.name}"`);
      notFound++;
    } else if (result.modifiedCount === 0) {
      console.log(`⏭️  UNCHANGED (already up to date): "${item.name}"`);
    } else {
      console.log(`✅  UPDATED: "${item.name}"`);
      updated++;
    }
  }

  console.log(`\n─────────────────────────────────`);
  console.log(`Total updated : ${updated}`);
  console.log(`Not found     : ${notFound}`);
  console.log(`─────────────────────────────────`);

  await mongoose.disconnect();
  console.log('\nDisconnected from MongoDB.');
}

updateImages().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
