# 🛍️ Shopy — Full Stack Mini E-Commerce

A complete full-stack cart system with Node.js + Express backend and a connected HTML frontend.

---

## Project Structure

```
shopy/
├── server.js          ← Express backend (API + serves frontend)
├── package.json       ← Dependencies
├── README.md          ← This file
└── public/
    └── index.html     ← Frontend (connected to API via fetch)
```

---

## Setup & Run

### Step 1 — Make sure Node.js is installed
Download from https://nodejs.org (v18 or above recommended)

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Start the server
```bash
npm start
```

### Step 4 — Open in browser
```
http://localhost:3000
```

That's it! The frontend and backend run together.

---

## API Endpoints (test in Postman)

Base URL: `http://localhost:3000`

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET | /api/products | — | Get all products |
| GET | /api/products/:id | — | Get single product |
| GET | /api/cart | — | View cart |
| POST | /api/cart | `{ "productId": 1 }` | Add to cart |
| GET | /api/cart/total | — | Total + 10% discount |
| DELETE | /api/cart/:id | — | Remove item |
| DELETE | /api/cart | — | Clear cart |

---

## Postman Quick Test

1. Add product 1: POST /api/cart → `{ "productId": 1 }`
2. Add product 2: POST /api/cart → `{ "productId": 2 }`
3. Check total:   GET  /api/cart/total  (discount applies since > ₹5000)
4. Remove item:   DELETE /api/cart/1
5. Clear all:     DELETE /api/cart

### Error cases
- POST with productId 4 → 400 out of stock
- POST same product twice → 409 conflict
- DELETE /api/cart/99 → 404 not found
