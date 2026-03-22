import React from "react";
import { useNavigate } from "react-router-dom";

const UserProductCard = ({ product }) => {
  const navigate = useNavigate();

  const discountedPrice = product.discount
    ? Math.round(product.price - (product.price * product.discount) / 100)
    : product.price;

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition duration-300 overflow-hidden group border">

      {/* IMAGE SECTION */}
      <div className="relative h-56 bg-gray-100 overflow-hidden">
        
        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full z-10">
            {product.discount}% OFF
          </span>
        )}

        {/* Image */}
        <img
  src={product.images?.[0]}
  alt={product.title}
  className="w-full h-full object-cover"
/>
        
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-3">

        {/* Category */}
        <p className="text-xs text-gray-400 uppercase tracking-wide">
          {product.catagory}
        </p>

        {/* Title */}
        <h2 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-black">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm line-clamp-2">
          {product.description}
        </p>

        {/* PRICE */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-black">
            Rs {discountedPrice}
          </span>

          {product.discount > 0 && (
            <span className="text-sm line-through text-gray-400">
              Rs {product.price}
            </span>
          )}
        </div>

        {/* BUTTON */}
        <button
          onClick={() => navigate(`/product/${product.id}`)}
          className="w-full bg-black text-white py-2.5 rounded-xl font-medium hover:bg-gray-900 transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default UserProductCard;