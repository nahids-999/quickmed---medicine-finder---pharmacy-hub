💊 QuickMed — Smart Pharmacy & Medicine Availability Finder

QuickMed is a modern, full-featured web application that connects patients with nearby pharmacies to check real-time medicine stock, compare prices, order prescription and OTC medications for home delivery or pickup, and track daily medication schedules with dose reminders.

⸻

📋 Table of Contents

1. Key Features
2. Tech Stack
3. Prerequisites
4. Step-by-Step Setup & Run in VS Code
5. Recommended VS Code Extensions
6. Available Scripts
7. Project Folder Structure
8. Manual Database Guide
    * Part 1: Current In-App Mock Database & LocalStorage
    * Part 2: How to Add / Edit / Delete Users, Medicines & Pharmacies Manually
    * Part 3: Manual SQL Schema (PostgreSQL / MySQL)
    * Part 4: Manual NoSQL Schema (MongoDB / Mongoose)
    * Part 5: Connecting a Backend API Server to Database
9. Troubleshooting & FAQs

⸻

✨ Key Features

* 🔍 Live Medicine Search & Filter: Instant search by Brand Name, Generic Name, Category, Form (Tablet, Syrup, Inhaler, etc.), and Prescription requirement.
* 🏪 Pharmacy Inventory & Availability Matrix: Real-time stock status across verified local pharmacies with live distance and price comparison.
* 📍 Location-Based Pharmacy Locator: Filter nearby pharmacies by distance, 24/7 operating hours, rating, and delivery availability.
* 🛒 Multi-Pharmacy Cart & Checkout: Seamless order checkout supporting both Home Delivery and Self-Pickup with delivery fee calculation.
* ⏰ Smart Medicine Pill Tracker & Reminders: Set custom dose schedules with meal timings (Before/After food), audio alarms, and daily dose logging.
* 📦 Live Order Tracking & Digital Receipts: Multi-step order fulfillment timeline (Pending ➔ Confirmed ➔ Preparing ➔ Out for Delivery ➔ Delivered).
* 🎨 Professional Design System: High-contrast slate and blue palette, responsive typography, modern cards, and intuitive mobile drawer navigation.

⸻

🛠 Tech Stack

* Frontend Framework: React 19 (TypeScript)
* Bundler & Dev Server: Vite 6
* Styling: Tailwind CSS v4
* Routing: React Router DOM v7
* Icons: Lucide React
* Animations & Effects: Motion & Canvas Confetti
* State & Storage: React Context API + Browser localStorage (Manual/Zero-config default)

⸻

💻 Prerequisites

Make sure you have the following installed on your computer:

1. Node.js: Version 18.x, 20.x, or higher
2. npm: Comes with Node.js. You may also use yarn or pnpm.
3. Visual Studio Code (VS Code)
4. Git: Optional, for cloning the project

To verify your Node.js and npm versions, run:

node -v
npm -v

⸻

🚀 Step-by-Step Setup & Run in VS Code

Follow these steps to run the QuickMed project locally in VS Code.

Step 1: Open the Project in VS Code

1. Open VS Code.
2. Click File > Open Folder…
3. Select the folder where the QuickMed project files are located.

Step 2: Open the Integrated Terminal

Press:

Ctrl + `

on Windows/Linux, or open Terminal > New Terminal from the top menu.

Step 3: Install Dependencies

In the terminal, run:

npm install

This downloads all required libraries, including React, Vite, Tailwind CSS, Lucide React, and other dependencies into the node_modules folder.

Step 4: Configure Environment Variables

If an .env.example file exists, create a .env file.

Windows PowerShell:

copy .env.example .env

Mac / Linux / Git Bash:

cp .env.example .env

Step 5: Start the Development Server

Run:

npm run dev

You will see output similar to:

VITE v6.2.3 ready in 250 ms
➜ Local:   http://localhost:3000/
➜ Network: http://192.168.x.x:3000/
➜ press h + enter to show help

Step 6: Open the Application

Open your browser and visit:

http://localhost:3000

You can use Chrome, Edge, Firefox, or another modern web browser.

⸻

🔌 Recommended VS Code Extensions

For the best development experience, install the following VS Code extensions:

1. Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss) — Provides Tailwind CSS autocomplete and class previews.
2. ESLint (dbaeumer.vscode-eslint) — Helps identify and fix code quality issues.
3. Prettier - Code Formatter (esbenp.prettier-vscode) — Automatically formats code.
4. Auto Rename Tag — Automatically renames paired HTML/JSX tags.
5. Auto Close Tag — Automatically closes HTML/JSX tags.

⸻

📜 Available Scripts

Inside the project root, you can run:

Command	Description
npm run dev	Starts the Vite development server on port 3000
npm run build	Compiles and bundles TypeScript and assets for production into dist/
npm run preview	Previews the production build locally
npm run lint	Runs TypeScript type checks (tsc --noEmit)
npm run clean	Removes the dist/ folder

⸻

📁 Project Folder Structure

├── public/                     # Static assets and icons
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── Footer.tsx          # Global footer with quick links & information
│   │   ├── MedicineCard.tsx    # Card for displaying medicine information
│   │   ├── Navbar.tsx          # Sticky navigation bar with cart badge
│   │   ├── OrderCard.tsx       # Order status summary card
│   │   ├── PharmacyCard.tsx    # Pharmacy profile card with distance & badge
│   │   ├── ReminderCard.tsx    # Daily medicine reminder card & alarm toggle
│   │   └── SearchBar.tsx       # Live search bar with instant suggestions
│   ├── context/
│   │   └── AppContext.tsx      # Global state: Cart, Reminders, Orders, Pharmacy Filter
│   ├── data/
│   │   └── mockData.ts         # Initial mock database (Medicines, Pharmacies, Inventory)
│   ├── pages/
│   │   ├── CartPage.tsx              # Cart review, delivery form & checkout
│   │   ├── FindMedicinePage.tsx      # Comprehensive medicine search & filter catalog
│   │   ├── HomePage.tsx              # Landing page hero, search, features & categories
│   │   ├── MedicineDetailsPage.tsx   # Detailed medicine information & store price comparison
│   │   ├── NearbyPharmaciesPage.tsx  # Nearby pharmacy locator
│   │   ├── OrderConfirmationPage.tsx # Receipt and order confirmation screen
│   │   ├── OrdersPage.tsx            # Order history & status tracker
│   │   ├── PharmacyDetailsPage.tsx   # Store profile & inventory catalog
│   │   └── RemindersPage.tsx         # Pill dosage schedule & tracker
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces & type definitions
│   ├── App.tsx                 # Root router and layout container
│   ├── index.css               # Global Tailwind CSS imports and custom rules
│   └── main.tsx                # React DOM render entry point
├── package.json                # Project dependencies and npm scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite server and plugin configuration
└── README.md                   # Step-by-step documentation

⸻

🗄 Manual Database Guide

The project is structured so you have full manual control over the data layer. You can use the built-in structured mock store (Zero-Backend Setup) or manually connect any SQL / NoSQL database.

⸻

Part 1: Current In-App Mock Database & LocalStorage

Currently, the application uses:

1. Initial Seed Data: Located in src/data/mockData.ts. This includes registered users, medicines, pharmacies, and inventory mapping.
2. Persistent User Data: Stored in the browser’s localStorage through src/context/AppContext.tsx.

The application uses the following localStorage keys:

* quickmed_users_v1: Registered patient and pharmacy partner accounts and passwords.
* quickmed_current_user_v1: Currently active user session and profile.
* quickmed_medicines_v1: Searchable medicine catalog.
* quickmed_pharmacies_v1: Registered pharmacies with GPS coordinates.
* quickmed_inventory_v1: Stock quantities and medicine prices.
* quickmed_cart_v1: Current active cart items with the selected pharmacy.
* quickmed_reminders_v1: User medicine reminders and dose history logs.
* quickmed_orders_v1: Placed orders with status, delivery address, items, and receipts.
* quickmed_searches_v1: Recent search keywords and location tags.

⸻

Part 2: How to Add / Edit / Delete Users, Medicines & Pharmacies Manually

To manually add or modify users, medicines, and pharmacies, open:

src/data/mockData.ts

1. Adding / Managing Users Manually

Add a new user to the INITIAL_USERS array:

{
  id: 'user-patient-2',
  name: 'Tanvir Hossain',
  email: 'tanvir@diu.edu.bd',
  phone: '+880 1812-345678',
  password: 'password123',
  role: 'patient', // 'patient' | 'pharmacy_owner'
  primaryAddress: 'House 14, Road 5, Dhanmondi',
  area: 'Central City / Downtown',
  city: 'Dhaka',
  emergencyContact: '+880 1711-000000 (Father)',
  bloodGroup: 'B+',
  allergies: ['Penicillin'],
  chronicConditions: ['Asthma'],
  createdAt: '2026-08-16T10:00:00Z',
}

2. Adding a New Medicine

Add a new object to the INITIAL_MEDICINES array:

{
  id: 'med-new-01',
  name: 'Azithromycin 500mg',
  genericName: 'Azithromycin',
  brand: 'Zithromax / Azee',
  category: 'Antibiotics',
  form: 'Tablet',
  dosage: '500mg',
  packageSize: 'Strip of 3 tablets',
  referencePrice: 7.50,
  description: 'Used for bacterial infections including respiratory tract infections, ear infections, and skin infections.',
  usageInfo: 'Take once daily 1 hour before or 2 hours after a meal for 3 to 5 days as prescribed.',
  sideEffects: 'Mild nausea, abdominal pain, diarrhea, headache.',
  storageInfo: 'Store below 25°C in a dry place protected from sunlight.',
  prescriptionRequired: true,
  manufacturer: 'Pfizer / Cipla',
  imageColor: 'from-blue-500 to-indigo-600'
}

3. Adding Stock for a Medicine

In the same src/data/mockData.ts file, add an entry to MOCK_INVENTORY:

{
  id: 'inv-new-01',
  pharmacyId: 'pharm-01',
  medicineId: 'med-new-01',
  price: 7.20,
  stockQuantity: 24,
  isAvailable: true,
  lastUpdated: '10 mins ago'
}

4. Adding a New Pharmacy

Add a new entry to the MOCK_PHARMACIES array:

{
  id: 'pharm-new-01',
  name: 'City Care Chemist & Drugstore',
  address: '124 Green Road, Dhanmondi',
  area: 'Dhanmondi',
  city: 'Dhaka',
  phone: '+880 1712-345678',
  email: 'citycare@pharmacy.com',
  distanceKm: 0.9,
  rating: 4.8,
  reviewCount: 94,
  isOpen: true,
  openingHours: '24 Hours Open',
  is24Hours: true,
  deliveryAvailable: true,
  deliveryFee: 1.50,
  minDeliveryMinutes: 20,
  latitude: 23.7465,
  longitude: 90.3760
}

⸻

Part 3: Manual SQL Schema (PostgreSQL / MySQL)

If you want to create a manual relational SQL database such as MySQL, PostgreSQL, Supabase, or Neon, execute the following SQL DDL statements:

-- 1. Create Medicines Table
CREATE TABLE medicines (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    generic_name VARCHAR(255) NOT NULL,
    brand VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    form VARCHAR(50) NOT NULL,
    dosage VARCHAR(50) NOT NULL,
    package_size VARCHAR(100) NOT NULL,
    reference_price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    usage_info TEXT,
    side_effects TEXT,
    storage_info TEXT,
    prescription_required BOOLEAN DEFAULT FALSE,
    manufacturer VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- 2. Create Pharmacies Table
CREATE TABLE pharmacies (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    area VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    distance_km DECIMAL(5, 2) DEFAULT 1.0,
    rating DECIMAL(3, 2) DEFAULT 4.5,
    review_count INT DEFAULT 0,
    is_open BOOLEAN DEFAULT TRUE,
    opening_hours VARCHAR(100) NOT NULL,
    is_24_hours BOOLEAN DEFAULT FALSE,
    delivery_available BOOLEAN DEFAULT TRUE,
    delivery_fee DECIMAL(10, 2) DEFAULT 2.00,
    min_delivery_minutes INT DEFAULT 30,
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7)
);
-- 3. Create Pharmacy Inventory (Junction Table)
CREATE TABLE pharmacy_inventory (
    id VARCHAR(50) PRIMARY KEY,
    pharmacy_id VARCHAR(50) REFERENCES pharmacies(id) ON DELETE CASCADE,
    medicine_id VARCHAR(50) REFERENCES medicines(id) ON DELETE CASCADE,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0,
    is_available BOOLEAN DEFAULT TRUE,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE(pharmacy_id, medicine_id)
);
-- 4. Create Orders Table
CREATE TABLE orders (
    id VARCHAR(50) PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    pharmacy_id VARCHAR(50) REFERENCES pharmacies(id),
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    delivery_address TEXT NOT NULL,
    delivery_type VARCHAR(20) NOT NULL,
    special_instructions TEXT,
    subtotal DECIMAL(10, 2) NOT NULL,
    delivery_fee DECIMAL(10, 2) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    payment_method VARCHAR(50) NOT NULL,
    estimated_delivery_time VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- 5. Create Order Items Table
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id VARCHAR(50) REFERENCES orders(id) ON DELETE CASCADE,
    medicine_id VARCHAR(50) REFERENCES medicines(id),
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL
);
-- 6. Create Medicine Reminders Table
CREATE TABLE medicine_reminders (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) DEFAULT 'guest',
    medicine_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    reminder_time VARCHAR(10) NOT NULL,
    secondary_time VARCHAR(10),
    frequency VARCHAR(50) NOT NULL,
    food_timing VARCHAR(50) NOT NULL,
    notes TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    start_date DATE NOT NULL,
    last_taken_date TIMESTAMP
);

⸻

Part 4: Manual NoSQL Schema (MongoDB / Mongoose)

If you prefer MongoDB, you can define Mongoose models as follows.

Medicine Model

// models/Medicine.js
const mongoose = require('mongoose');
const MedicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  genericName: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  form: { type: String, required: true },
  dosage: { type: String, required: true },
  packageSize: { type: String, required: true },
  referencePrice: { type: Number, required: true },
  description: String,
  usageInfo: String,
  sideEffects: String,
  prescriptionRequired: { type: Boolean, default: false },
  manufacturer: String
}, { timestamps: true });
module.exports = mongoose.model('Medicine', MedicineSchema);

Order Model

// models/Order.js
const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  pharmacyId: { type: String, required: true },
  pharmacyName: { type: String, required: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  deliveryAddress: { type: String, required: true },
  deliveryType: { type: String, enum: ['delivery', 'pickup'], default: 'delivery' },
  specialInstructions: String,
  items: [{
    medicineId: String,
    name: String,
    quantity: Number,
    unitPrice: Number
  }],
  subtotal: Number,
  deliveryFee: Number,
  totalAmount: Number,
  status: { type: String, default: 'Pending' },
  paymentMethod: String,
  estimatedDeliveryTime: String
}, { timestamps: true });
module.exports = mongoose.model('Order', OrderSchema);

⸻

Part 5: Connecting a Backend API Server to Database

When you are ready to connect the application to an Express.js backend:

1. Create an API Server

Create an api/ folder or a server.ts file:

import express from 'express';
const app = express();
app.use(express.json());
// Example API endpoint to get all medicines
app.get('/api/medicines', async (req, res) => {
  // Query your manual database:
  // const medicines = await db.query('SELECT * FROM medicines');
  // res.json(medicines);
});
// Example API endpoint to place an order
app.post('/api/orders', async (req, res) => {
  const newOrder = req.body;
  // Insert order into your database
  // res.status(201).json({ success: true, order: newOrder });
});
app.listen(5000, () => {
  console.log('Server running on port 5000');
});

2. Connect the React Application to the Backend

In your React components or AppContext.tsx, replace local mock data calls with standard fetch or axios requests:

const fetchMedicines = async () => {
  const response = await fetch('/api/medicines');
  const data = await response.json();
  setMedicines(data);
};

⸻

❓ Troubleshooting & FAQs

Q1: npm install throws peer dependency errors

Fix:

npm install --legacy-peer-deps

If necessary, you can also try:

npm install --force

Q2: Port 3000 is already in use

Vite may automatically select another available port, such as 3001.

Alternatively, you can change the port in your Vite configuration or package.json, for example:

vite --port=5173

Q3: How do I clear the cart or saved reminders during testing?

Open your browser’s Developer Tools, go to:

Application → Local Storage

Then clear the stored data.

You can also use the Clear All buttons available on the Cart and Reminders pages.

Q4: TypeScript errors when adding custom fields

If you add custom fields to users, medicines, pharmacies, or other objects, update the corresponding interface definitions in:

src/types/index.ts

Make sure the TypeScript interfaces match the structure of your data objects.

⸻

📄 License

This project is built for healthcare accessibility, personal use, and portfolio demonstrations. Feel free to modify and expand it.