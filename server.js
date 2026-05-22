const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─────────────────────────────────────────────
// PRODUCT CATALOG
// ─────────────────────────────────────────────
const products = [
  { id: 1, name: "Wireless Earbuds",           price: 2999, category: "Electronics", inStock: true,  icon: "🎧" },
  { id: 2, name: "Mechanical Keyboard",        price: 4999, category: "Electronics", inStock: true,  icon: "⌨️" },
  { id: 3, name: "Cotton Hoodie",              price: 1499, category: "Clothing",    inStock: true,  icon: "👕" },
  { id: 4, name: "JavaScript: The Good Parts", price: 799,  category: "Books",       inStock: false, icon: "📘" },
  { id: 5, name: "Desk Lamp",                  price: 1299, category: "Home",        inStock: true,  icon: "💡" },
];

let cart = [];

// ─────────────────────────────────────────────
// API ROUTES
// ─────────────────────────────────────────────

// GET /api/products
app.get('/api/products', (req, res) => {
  res.json({ success: true, count: products.length, products });
});

// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ success: false, message: `Product with id ${req.params.id} not found` });
  res.json({ success: true, product });
});

// GET /api/cart
app.get('/api/cart', (req, res) => {
  res.json({ success: true, count: cart.length, cart });
});

// POST /api/cart  — body: { productId }
app.post('/api/cart', (req, res) => {
  const { productId } = req.body;
  if (!productId) return res.status(400).json({ success: false, message: 'productId is required' });

  const product = products.find(p => p.id === parseInt(productId));
  if (!product) return res.status(404).json({ success: false, message: `Product ${productId} not found` });
  if (!product.inStock) return res.status(400).json({ success: false, message: `"${product.name}" is out of stock` });
  if (cart.find(p => p.id === product.id)) return res.status(409).json({ success: false, message: `"${product.name}" already in cart` });

  cart.push({ ...product });
  res.status(201).json({ success: true, message: `"${product.name}" added to cart`, cart });
});

// DELETE /api/cart/:id
app.delete('/api/cart/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = cart.find(p => p.id === id);
  if (!item) return res.status(404).json({ success: false, message: `Item ${id} not found in cart` });

  cart = cart.filter(p => p.id !== id);
  res.json({ success: true, message: `"${item.name}" removed`, cart });
});

// GET /api/cart/total
app.get('/api/cart/total', (req, res) => {
  if (cart.length === 0) {
    return res.json({ success: true, message: 'Cart is empty', itemCount: 0, subtotal: 0, discountApplied: false, discount: 0, total: 0 });
  }
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const hasDiscount = subtotal > 5000;
  const discount = hasDiscount ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;
  res.json({ success: true, itemCount: cart.length, subtotal, discountApplied: hasDiscount, discountPercent: hasDiscount ? '10%' : '0%', discount, total });
});

// DELETE /api/cart
app.delete('/api/cart', (req, res) => {
  const count = cart.length;
  cart = [];
  res.json({ success: true, message: `Cart cleared. ${count} item(s) removed.`, cart });
});

// 404 API fallback
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─────────────────────────────────────────────
// START
// ─────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log('');
  console.log('  🛍️  Shopy is running!');
  console.log(`  👉  Open http://localhost:${PORT} in your browser`);
  console.log('');
  console.log('  API endpoints available at:');
  console.log(`  GET    http://localhost:${PORT}/api/products`);
  console.log(`  POST   http://localhost:${PORT}/api/cart`);
  console.log(`  GET    http://localhost:${PORT}/api/cart/total`);
  console.log(`  DELETE http://localhost:${PORT}/api/cart/:id`);
  console.log(`  DELETE http://localhost:${PORT}/api/cart`);
  console.log('');
});
