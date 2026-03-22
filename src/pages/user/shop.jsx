import React, { useEffect, useState } from "react";
import { getProducts } from "../../utils/storage";
import UserProductCard from "../../components/UserProductCard.jsx";
import { useLocation } from "react-router-dom";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const location = useLocation();

  useEffect(() => {
    const loadProducts = () => {
      const allProducts = getProducts();

      // ✅ FILTER ONLY ACTIVE PRODUCTS
      const activeProducts = allProducts.filter(
        (p) => p.status === "active"
      );

      setProducts(activeProducts);

      // 🔥 CATEGORY FROM URL
      const query = new URLSearchParams(location.search);
      const cat = query.get("category");

      // ✅ FIXED FILTER LOGIC (IMPORTANT 🔥)
      if (!cat || cat === "All") {
        setFiltered(activeProducts);
      } else {
        const filteredProducts = activeProducts.filter(
          (p) =>
            p.catagory?.toLowerCase().trim() ===
            cat?.toLowerCase().trim()
        );

        setFiltered(filteredProducts);
      }
    };

    loadProducts();

    window.addEventListener("productsUpdated", loadProducts);
    return () =>
      window.removeEventListener("productsUpdated", loadProducts);
  }, [location.search]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Shop All Products</h1>

      {/* 🔥 PRODUCTS */}
      {filtered.length === 0 ? (
        <div className="text-center text-gray-500 text-xl mt-20">
          🚫 No Products Found
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <UserProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;