// App.js
import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";

// 🟢 Storage Seeds
import { seedCategories, seedProducts } from "./utils/storage";

// ================= USER PAGES =================
import Shop from "./pages/user/shop";
import ProductDetail from "./components/ProductDetail";
import Search from "./pages/user/Search";
import Checkout from "./pages/user/Checkout";
import Invoice from "./pages/user/Invoice";

// ================= ADMIN PAGES =================
import AddProduct from "./pages/admin/addProduct";
import AddCatagory from "./pages/admin/AddCategory";
import Orders from "./pages/admin/Orders";

// 🔐 PROTECTED ROUTE
import ProtectedRoute from "./components/ProtectedRoute";

// 🧠 ADMIN LAYOUT
import AdminLayout from "./components/AdminLayout";

// COMMON
import Contact from "./components/contact";
import Home from "./components/home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import UserLogin from "./components/userLogin";
import About from "./components/about";
import CartPage from "./components/Cart";

function App() {
  // 🔹 Seed Categories + Products on App load
  useEffect(() => {
    seedCategories(); // only if empty
    seedProducts();   // overwrite every time for demo
  }, []);

  return (
    <>
      {/* 🔥 Navbar */}
      <Navbar />

      {/* 🔄 Routes */}
      <Routes>
        {/* ================= USER ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/search" element={<Search />} />

        {/* ================= ADMIN ROUTES (WITH LAYOUT) ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* 👇 Nested Admin Routes */}
          <Route path="orders" element={<Orders />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="add-category" element={<AddCatagory />} />
        </Route>
      </Routes>

      {/* 🔥 Footer */}
      <Footer />
    </>
  );
}

export default App;