# SayurKu Web Application

SayurKu is a modern web application designed for fresh agriculture e-commerce, enabling transaction flows between buyers, sellers, and system administrators. The application is built using Next.js, featuring a clean user interface, role-based page structures, dynamic catalog updates, persistent shopping carts, and wishlist functionality.

## Purpose

The primary purpose of SayurKu is to provide a structured platform that integrates the roles of three distinct actors in the agricultural distribution chain:
* **Buyers (Customers)**: Browse fresh agricultural products, search dynamically, filter products by category, manage a shopping cart and wishlist, input shipping details, complete checkouts, and view their personal transaction history.
* **Sellers (Merchants)**: Manage their own product catalogs (add new products with image uploads and automatic client-side canvas compression, edit existing details, and delete entries) and track incoming buyer orders placed for their items.
* **Administrators (Platform Managers)**: Access platform-wide analytics, monitor all global orders, manage user accounts (updating roles or deleting accounts), and maintain the global product directory.

---

## Key Features

### 1. Role-Based Navigation and Redirects
* Automatic session checking redirects sellers to the Seller Dashboard (/seller) and administrators to the Admin Console (/admin) immediately upon logging in.
* Buyers remain on the storefront homepage (/) to shop.
* Simplified user registration includes a drop-down role selector for buyer and seller registration.

### 2. Client-Side Image Compression
* To prevent database bloat, the seller dashboard uses HTML5 Canvas to automatically compress uploaded product images to a maximum width or height of 600px.
* Uploaded files are exported as highly optimized JPEG Data URLs (70% quality Base64 strings) before being persisted.

### 3. Dynamic Filtering and Smooth Scroll
* Category cards (Fresh Fruit, Fresh Vegetables, Meat and Fish) allow buyers to filter products. Clicking a card smoothly scrolls the viewport to the catalog grid.
* The View All action link clears filters and scrolls back to the top of the grid.

### 4. Interactive Fly-to-Cart Animation
* Adding an item to the cart triggers a visual fly-to-cart circle transition moving towards the cart badge, coupled with custom glassmorphic success toast notices instead of forced sidebar drawer expansions.

### 5. Custom Notification System
* The native browser alert alerts have been replaced with a customized alert modal component featuring dynamic icons and context-specific styles.

---

## Production Deployment and Vercel KV

SayurKu is configured with a hybrid database adapter designed to run seamlessly in local development and production environments.

### Local Development Mode
* The application reads and writes to a local JSON file database (/database/db.json) asynchronously using serialized non-blocking Promise queues to prevent file corruption.

### Production Mode (Vercel KV)
* When deployed on Vercel and connected to a Vercel KV (Redis) database, the application automatically switches to reading and writing database records to Vercel KV.

---

## How to Test

### Seeding Test Accounts
When the database is first initialized, the application seeds the following test accounts:
* **Admin**:
  - Email: admin@sayurku.com
  - Password: adminpass
* **Seller**:
  - Email: seller@sayurku.com
  - Password: sellerpass
* **Buyer**:
  - Email: buyer@sayurku.com
  - Password: buyerpass

---

## Deployment Steps

To deploy this project to Vercel:
1. Initialize git and push your repository to GitHub.
2. Link the repository to your Vercel account.
3. Add the following environment variables in the Vercel project configuration:
   - SESSION_SECRET (a secure random string)
   - NODE_ENV (set to production)
4. Navigate to the Storage tab in your Vercel project dashboard, create a new KV database, and connect it to your project.
5. Redeploy the application.
