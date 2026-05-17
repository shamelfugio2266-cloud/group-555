import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/NavBar";
import BookingForm from "./BookingForm"; // Import your booking form
import Catalog from "./pages/Catalog";
import Checkout from "./pages/Checkout";
import AdminDashboard from "./pages/AdminDashboard";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import OrderHistory from "./pages/OrderHistory";

function App() {
  return (
    <Router>
      <CartProvider>
        <AuthProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<BookingForm />} /> {/* Booking form as homepage */}
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/booking" element={<BookingForm />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/orders" element={<OrderHistory />} />
          </Routes>
        </AuthProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
