import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CartProvider from "./assets/context/CartProvider";
import Navbar from "./assets/components/Navbar";

import Login from "./assets/pages/Login";
import Register from "./assets/pages/Register";
import Home from "./assets/pages/Home";
import Menu from "./assets/pages/Menu";
import Cart from "./assets/pages/Cart";
import Checkout from "./assets/pages/Checkout";                       // NEW
import ProtectedRoute from "./assets/components/ProtectedRoute";      // NEW
import MyOrders from "./assets/pages/MyOrders";
import About from "./assets/pages/About";
import Contact from "./assets/pages/Contact";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route path="/home" element={<><Navbar /><Home /></>} />
          <Route path="/menu" element={<><Navbar /><Menu /></>} />
          <Route path="/cart" element={<><Navbar /><Cart /></>} />

          {/* NEW: Checkout (login required) */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Navbar />
                <Checkout />
              </ProtectedRoute>
            }
          />

          {/* My Orders (login required) */}
          <Route
            path="/myorders"
            element={
              <ProtectedRoute>
                <Navbar />
                <MyOrders />
              </ProtectedRoute>
            }
          />

          <Route path="/about" element={<><Navbar /><About /></>} />
          <Route path="/contact" element={<><Navbar /><Contact /></>} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;