import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import CartItem from './models/CartItem.js';

const products = [
  { name: 'Wireless Earbuds', price: 1999, image: 'https://picsum.photos/seed/ear/600/400' },
  { name: 'Gaming Keyboard RGB', price: 2499, image: 'https://picsum.photos/seed/kb/600/400' },
  { name: 'Running Shoes', price: 1799, image: 'https://picsum.photos/seed/shoe/600/400' },
  { name: 'Water Bottle', price: 499, image: 'https://picsum.photos/seed/bottle/600/400' },
  { name: 'Cotton T-Shirt', price: 599, image: 'https://picsum.photos/seed/tee/600/400' }
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Product.deleteMany({});
  await CartItem.deleteMany({});
  const inserted = await Product.insertMany(products);
  await CartItem.insertMany([{ product: inserted[0]._id, qty: 2 }]);
  console.log('✅ Seeded products & sample cart item');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
