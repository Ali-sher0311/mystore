import React, { useEffect, useState } from "react";
import { getProducts, getCatagories } from "../../utils/storage";
import ProductCard from "../../components/productCard";
import CategoryDropdown from "../../components/CategoryDropdown";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const loadData = () => setProducts(getProducts());

    loadData();
    window.addEventListener("productsUpdated", loadData);

    setCategories(getCatagories());

    return () => {
      window.removeEventListener("productsUpdated", loadData);
    };
  }, []);

  const deleteProduct = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
    window.dispatchEvent(new Event("productsUpdated"));
  };

  const updateProduct = (updatedProduct) => {
    const updated = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
    window.dispatchEvent(new Event("productsUpdated"));
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.catagory === selectedCategory);

  return (
    <div className="p-6">
      <CategoryDropdown
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="grid grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={deleteProduct}
            onUpdate={updateProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;