# Example POST requests and how to use them

Below are example requests (curl and PowerShell) for registering, logging in, and creating an order using the API.

Base URL: `http://localhost:5000` (adjust port if you set `PORT` in `.env`)

1) Register a user

curl (bash / WSL):

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","password":"password123"}'
```

PowerShell (Invoke-RestMethod):

```powershell
$body = @{ name='Jane'; email='jane@example.com'; password='password123' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/auth/register -Body $body -ContentType 'application/json'
```

Response contains `token` which you must send in `Authorization` header for protected routes:
`Authorization: Bearer <token>`

2) Login (get token)

```bash
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"jane@example.com","password":"password123"}'
```

3) Create order (authenticated)

Replace `<TOKEN>` with the token from login.

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"orderItems":[{"product":"<PRODUCT_ID>","name":"Silk Scarf","qty":2,"price":29.99}],"shippingAddress":{"address":"123 Main","city":"Baku","postalCode":"AZ1000","country":"Azerbaijan"},"paymentMethod":"cash","totalPrice":59.98}'
```

PowerShell equivalent (replace token and product id):

```powershell
$body = @{
  orderItems = @(@{ product = '<PRODUCT_ID>'; name = 'Silk Scarf'; qty = 2; price = 29.99 })
  shippingAddress = @{ address = '123 Main'; city = 'Baku'; postalCode = 'AZ1000'; country = 'Azerbaijan' }
  paymentMethod = 'cash'
  totalPrice = 59.98
} | ConvertTo-Json -Depth 4

Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/orders -Body $body -Headers @{ Authorization = 'Bearer <TOKEN>' } -ContentType 'application/json'
```

How it works (short explanation):
- Step 1: Register or login to obtain JWT token.
- Step 2: Use token in `Authorization` header to call protected endpoints.
- Step 3: For admin-only endpoints (create product/category), either use the admin account created by the seed script (`admin@example.com` / `password123`) or promote a user to admin in the database.

Seed tip: To create initial data and an admin account automatically, run the included seed script (it connects directly to MongoDB):

```powershell
cd C:\Users\Lenovo\Desktop\online-api
Copy-Item .env.example .env
Edit the .env file to set MONGO_URI and JWT_SECRET
npm install
npm run seed
```

After seeding the DB, login with `admin@example.com` / `password123` to get an admin token and then call the admin endpoints.
