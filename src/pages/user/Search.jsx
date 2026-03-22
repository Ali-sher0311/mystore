import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getProducts } from "../../utils/storage";
import UserProductCard from "../../components/UserProductCard";

const Search = () => {
  const location = useLocation();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const products = getProducts();

    const query = new URLSearchParams(location.search);
    const searchText = query.get("q") || "";

    const filtered = products.filter((p) =>
      p.title?.toLowerCase().includes(searchText.toLowerCase())
    );

    setResults(filtered);
  }, [location.search]);

  const query = new URLSearchParams(location.search).get("q");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* HEADING */}
      <h1 className="text-3xl font-bold mb-2">
        Search: "{query}"
      </h1>

      <p className="text-gray-500 mb-6">
        {results.length} products
      </p>

      {/* RESULTS */}
      {results.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-2xl font-semibold text-gray-600">
            No products found for "{query}"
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