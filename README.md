# AnkeshX Domain Registration Platform

A full-stack domain marketplace platform built with Next.js, similar to GoDaddy.

## Features

- 🔍 **Domain Search** - Search for available domains across multiple TLDs
- 🛒 **Shopping Cart** - Add multiple domains to cart
- 💳 **Secure Payment** - Stripe integration for payments
- 👤 **User Authentication** - Sign up/login with NextAuth.js
- 📊 **Admin Dashboard** - Manage domains, users, and orders
- 📱 **Responsive Design** - Works on all devices

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payment**: Stripe
- **State Management**: Zustand

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Stripe account

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your credentials:
   - Database connection string
   - NextAuth secret
   - Stripe keys

5. Set up the database:
```bash
npm run db:push
```

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── api/          # API routes
│   │   ├── (pages)/      # Page components
│   │   └── layout.tsx    # Root layout
│   ├── components/       # React components
│   ├── lib/              # Utility functions
│   └── types/            # TypeScript types
├── prisma/
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth routes

### Domains
- `GET /api/domains/search?q={query}` - Search domains
- `GET /api/domains` - Get all domains
- `POST /api/domains` - Create domain (admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart?itemId={id}` - Remove item from cart

### Checkout
- `POST /api/checkout` - Create Stripe checkout session

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/orders` - All orders
- `GET /api/admin/users` - All users

## Database Schema

The platform uses PostgreSQL with the following main models:
- `User` - User accounts
- `Domain` - Domain listings
- `Cart` - Shopping carts
- `CartItem` - Cart items
- `Order` - Orders
- `OrderItem` - Order items

## Environment Variables

```env
DATABASE_URL=              # PostgreSQL connection string
NEXTAUTH_URL=              # App URL
NEXTAUTH_SECRET=           # Random secret key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=  # Stripe public key
STRIPE_SECRET_KEY=         # Stripe secret key
STRIPE_WEBHOOK_SECRET=     # Stripe webhook secret
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio

## License

MIT

## Author

Ankesh Padvi
```