import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';

// Pages
import { HomePage } from './pages/HomePage';
import { FindMedicinePage } from './pages/FindMedicinePage';
import { MedicineDetailsPage } from './pages/MedicineDetailsPage';
import { NearbyPharmaciesPage } from './pages/NearbyPharmaciesPage';
import { PharmacyDetailsPage } from './pages/PharmacyDetailsPage';
import { CartPage } from './pages/CartPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { RemindersPage } from './pages/RemindersPage';
import { OrdersPage } from './pages/OrdersPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { PharmacyAdminPage } from './pages/PharmacyAdminPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-blue-600 selection:text-white font-sans">
          
          {/* Main Top Navigation */}
          <Navbar />

          {/* Main App Content Viewport */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/medicines" element={<FindMedicinePage />} />
              <Route path="/medicine/:id" element={<MedicineDetailsPage />} />
              <Route path="/pharmacies" element={<NearbyPharmaciesPage />} />
              <Route path="/pharmacy/:id" element={<PharmacyDetailsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
              <Route path="/reminders" element={<RemindersPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/dashboard" element={<UserDashboardPage />} />
              <Route path="/pharmacy-admin" element={<PharmacyAdminPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Floating Toast Notification Stack */}
          <ToastContainer />
        </div>
      </Router>
    </AppProvider>
  );
}
