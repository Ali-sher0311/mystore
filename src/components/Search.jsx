import React, { useEffect, useState } from "react";
import { getProducts } from "../../utils/storage";
import { useLocation } from "react-router-dom";
import UserProductCard from "../../components/UserProductCard";

const Search = () => {
  const [results, setResults] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const products = getProducts();

    const query = new URLSearchParams(location.search);
    const searchText = query.get("q")?.toLowerCase().trim();

    const activeProducts = products.filter(p => p.status === "active");

    const filtered = activeProducts.filter((p) =>
      p.title?.toLowerCase().includes(searchText)
    );

    setResults(filtered);
  }, [location.search]);

  const query = new URLSearchParams(location.search);
  const searchText = query.get("q");

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-2">
        Search: "{searchText}"
      </h1>

      <p className="text-gray-500 mb-6">
        {results.length} products
      </p>

      {results.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-xl text-gray-500">
            No products found for "{searchText}"
          </h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((product) => (
            <UserProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
};

export default Search;