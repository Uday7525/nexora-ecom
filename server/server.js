import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Product from './models/Product.js';
import CartItem from './models/CartItem.js';

const app = express();
app.use(cors());
app.use(express.json());

await mongoose.connect(process.env.MONGODB_URI);

// GET /api/products
app.get('/api/products', async (_req, res) => {
  const products = await Product.find().select('_id name price image');
  res.json(products);
});

// GET /api/cart -> items + total
app.get('/api/cart', async (_req, res) => {
  const items = await CartItem.find().populate('product', 'name price image');
  const total = items.reduce((s, i) => s + (i.product?.price ?? 0) * i.qty, 0);
  res.json({ items, total });
});

// POST /api/cart { productId, qty }
app.post('/api/cart', async (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty || qty < 1) return res.status(400).json({ message: 'Invalid payload' });
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const existing = await CartItem.findOne({ product: productId });
  const saved = existing
    ? await CartItem.findByIdAndUpdate(existing._id, { $inc: { qty } }, { new: true })
    : await CartItem.create({ product: productId, qty });

  res.status(201).json(saved);
});

// PATCH /api/cart/:id -> update quantity
app.patch('/api/cart/:id', async (req, res) => {
  const { qty } = req.body;
  if (qty < 1) return res.status(400).json({ message: 'Qty must be >= 1' });
  const item = await CartItem.findByIdAndUpdate(req.params.id, { qty }, { new: true });
  if (!item) return res.status(404).json({ message: 'Cart item not found' });
  res.json(item);
});

// DELETE /api/cart/:id
app.delete('/api/cart/:id', async (req, res) => {
  const del = await CartItem.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ message: 'Cart item not found' });
  res.json({ message: 'Removed' });
});

// POST /api/checkout -> mock receipt
app.post('/api/checkout', async (_req, res) => {
  const items = await CartItem.find().populate('product', 'name price');
  const total = items.reduce((s, i) => s + (i.product?.price ?? 0) * i.qty, 0);
  const receipt = {
    total,
    timestamp: new Date().toISOString(),
    items: items.map(i => ({ name: i.product.name, price: i.product.price, qty: i.qty }))
  };
  await CartItem.deleteMany({});
  res.json({ receipt });
});

app.listen(process.env.PORT || 4000, () =>
  console.log(`API running on http://localhost:${process.env.PORT || 4000}`)
);
