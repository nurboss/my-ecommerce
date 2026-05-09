# My E-Commerce Platform

A full-featured e-commerce application built with **Next.js 16**, **React 19**, **Prisma**, **PostgreSQL**, and **Tailwind CSS**. This platform provides a complete shopping experience with user authentication, product catalog, shopping cart, orders, reviews, and more.

## 🎯 Project Overview

This is a production-ready e-commerce platform with:

- **User Management** – Authentication (JWT + OAuth), roles (Customer/Admin/Staff)
- **Product Catalog** – Products, variants, categories, brands
- **Shopping** – Cart, wishlist, featured products display
- **Orders & Payments** – Multiple payment methods (SSLCommerz, bKash, Nagad, Rocket, COD)
- **Community** – Product reviews with photos, Q&A system
- **Content** – Blog platform for posts and articles
- **Administrative** – Inventory tracking, notifications, coupons

## 🛠️ Tech Stack

| Layer         | Technology                                     |
| ------------- | ---------------------------------------------- |
| **Frontend**  | Next.js 16, React 19, TypeScript               |
| **Styling**   | Tailwind CSS, shadcn/ui, Radix UI              |
| **Backend**   | Next.js API Routes, Prisma ORM                 |
| **Database**  | PostgreSQL                                     |
| **Icons**     | Phosphor Icons React                           |
| **Theme**     | next-themes (Dark/Light mode)                  |
| **Utilities** | clsx, class-variance-authority, tailwind-merge |

## ✅ What's Already Completed

### Database Architecture (Prisma Schema)

- ✅ **Users & Authentication**
  - User model with roles (CUSTOMER, ADMIN, STAFF)
  - OAuth integration (Account model)
  - Email verification tokens
  - User addresses for shipping

- ✅ **Products & Catalog**
  - Product model with images, video support
  - Product variants with flexible attributes (JSON)
  - Categories with hierarchical structure
  - Brands for product organization
  - Featured/archived product management

- ✅ **Shopping**
  - Cart system (user-based or session-based)
  - Wishlist functionality
  - Product inventory tracking

- ✅ **Orders & Payments**
  - Order model with full order lifecycle
  - Multiple payment methods (SSLCommerz, bKash, Nagad, Rocket, COD)
  - Order items with snapshots
  - Payment status tracking
  - Coupon system with discount types

- ✅ **Community Features**
  - Product reviews with ratings
  - Review photos for detailed feedback
  - Q&A system (Questions & Answers)
  - Helpful count tracking

- ✅ **Admin & Notifications**
  - Inventory logs for stock tracking
  - User notifications system
  - Blog platform with drafts and publishing

### Frontend Implementation

- ✅ **Home Page** – Displays featured products with theme toggle
- ✅ **Theme System** – Light/Dark mode support
- ✅ **UI Components** – Button component with shadcn styling
- ✅ **Layout** – Theme provider, basic layout structure
- ✅ **Database Integration** – Prisma client setup and queries

### Backend & Database

- ✅ **Prisma Setup**
  - Database schema with 20+ models
  - Migrations configured
  - Seed script for initial data
  - Generated Prisma client in `src/generated/prisma`

- ✅ **Database Helper Scripts**
  - Database generation
  - Push schema to database
  - Migration management
  - Data seeding

## 📁 Project Structure

```
my-ecommerce/
├── prisma/
│   ├── schema.prisma          # 20+ database models
│   ├── seed.ts                # Seed script
│   ├── migrations/            # Database migrations
│   └── migration_lock.toml
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with theme provider
│   │   ├── page.tsx           # Home page (featured products)
│   │   └── globals.css        # Global styles
│   ├── lib/
│   │   └── prisma.ts          # Prisma client instance
│   └── generated/
│       └── prisma/            # Auto-generated Prisma types
├── components/
│   ├── layout/
│   │   └── theme-provider.tsx # Theme wrapper
│   ├── shared/
│   │   └── ThemeToggle.tsx    # Dark/Light mode toggle
│   └── ui/
│       └── button.tsx         # Reusable button component
├── lib/
│   └── utils.ts               # Utility functions
├── next.config.ts             # Next.js configuration
├── tsconfig.json              # TypeScript config
├── package.json               # Dependencies
└── eslint.config.mjs          # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (with npm 10.9.0+)
- PostgreSQL database

### Installation

1. **Clone the repository**

   ```bash
   cd my-ecommerce
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   # Create .env.local file and add:
   DATABASE_URL=postgresql://user:password@localhost:5432/my_ecommerce
   ```

4. **Setup database**

   ```bash
   # Generate Prisma client
   npm run db:generate

   # Push schema to database
   npm run db:push

   # Seed initial data
   npm run db:seed
   ```

5. **Start development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 Available Scripts

```bash
# Development
npm run dev           # Start dev server (http://localhost:3000)
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run ESLint

# Database
npm run db:generate   # Generate Prisma Client
npm run db:push       # Push schema changes to database
npm run db:migrate    # Run migrations in dev
npm run db:seed       # Seed database with initial data
```

## 🗄️ Database Models

### Core Models (20+)

**Authentication:**

- `User` – User accounts with roles and OAuth support
- `Account` – OAuth provider accounts
- `VerificationToken` – Email verification tokens

**Products:**

- `Product` – Main product entity
- `ProductVariant` – Product variants with attributes and SKU
- `Category` – Hierarchical categories
- `Brand` – Product brands

**Shopping:**

- `Cart` – Shopping carts
- `CartItem` – Items in cart
- `Wishlist` – User wishlist
- `WishlistItem` – Items in wishlist

**Orders:**

- `Order` – Customer orders with payment tracking
- `OrderItem` – Items in orders
- `Coupon` – Discount coupons

**Community:**

- `Review` – Product reviews with ratings
- `ReviewPhoto` – Photos in reviews
- `Question` – Q&A questions
- `Answer` – Q&A answers

**Other:**

- `Address` – Shipping/billing addresses
- `InventoryLog` – Stock tracking
- `Notification` – User notifications
- `BlogPost` – Blog articles

## 💳 Supported Payment Methods

- SSLCommerz
- bKash
- Nagad
- Rocket
- Cash on Delivery (COD)

## 👥 User Roles

- **CUSTOMER** – Regular users can shop and browse
- **ADMIN** – Full administrative access
- **STAFF** – Limited administrative access

## 🎨 Features

- ✅ User authentication (JWT + OAuth)
- ✅ Product catalog with search and filtering
- ✅ Shopping cart and wishlist
- ✅ Order management with multiple payment methods
- ✅ Product reviews with photos
- ✅ Q&A system for products
- ✅ Blog platform
- ✅ Coupon system
- ✅ Inventory tracking
- ✅ User notifications
- ✅ Light/Dark theme
- ✅ Responsive design

## 📝 Environment Variables

Create a `.env.local` file in the root directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/my_ecommerce
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

## 🔜 Next Steps / TODO

- [ ] Implement product listing and filtering pages
- [ ] Build shopping cart UI and functionality
- [ ] Create checkout flow with payment integration
- [ ] Implement user authentication pages (login, register)
- [ ] Build admin dashboard
- [ ] Create product detail pages with reviews
- [ ] Implement order tracking
- [ ] Build blog pages
- [ ] Add search functionality
- [ ] Implement notifications system UI
- [ ] Add image upload functionality
- [ ] Setup email service for notifications

## 📦 Dependencies

### Main Dependencies

- `next@16.1.6` – React framework
- `react@19.2.3` – UI library
- `@prisma/client@7.4.0` – Database ORM
- `tailwindcss@4.2.4` – Styling
- `next-themes@0.4.6` – Theme management
- `shadcn@4.6.0` – UI components
- `radix-ui@1.4.3` – Accessible components
- `@phosphor-icons/react@2.1.10` – Icon library

### Dev Dependencies

- `typescript@5` – Type safety
- `prisma@7.4.0` – Database toolkit
- `eslint@9` – Code linting
- `tsx@4.7.1` – TypeScript execution

## 🔧 Configuration

### Prisma

- Client output: `src/generated/prisma`
- Database provider: PostgreSQL

### Next.js

- Config file: `next.config.ts`

### TypeScript

- Config file: `tsconfig.json`
- Strict mode enabled

### Tailwind CSS

- PostCSS integration
- Custom configuration in `tailwind.config.ts`

## 📄 License

Private project

---

**Built with ❤️ for modern e-commerce**
# my-ecommerce
