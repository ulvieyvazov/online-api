# Online Boutique API

Express.js API with MongoDB (Mongoose) for a simple online boutique.

Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:

```powershell
cd c:\Users\Lenovo\Desktop\online-api
npm install
```

3. Run in dev:

```powershell
npm run dev
```

API Endpoints (overview)

- `POST /api/auth/register` — register user
- `POST /api/auth/login` — login
- `GET /api/auth/profile` — get current user (auth required)
- `GET /api/products` — list products
- `GET /api/products/:id` — get product
- `POST /api/products` — create product (admin)
- `PUT /api/products/:id` — update product (admin)
- `DELETE /api/products/:id` — delete (admin)
- `POST /api/orders` — create order (auth)
- `GET /api/orders/my` — get my orders (auth)
- `GET /api/orders` — get all orders (admin)

Notes

- Minimal, ready to extend (images, payments, validations, tests).
- Use Postman or similar for testing. Send `Authorization: Bearer <token>` header for protected routes.
