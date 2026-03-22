import React from "react";

const CategoryDropdown = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div className="relative inline-block group mb-6 z-50">
      
      {/* Button */}
      <button className="bg-black text-white px-4 py-2 rounded">
        {selectedCategory}
      </button>

      {/* Dropdown */}
      <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-md w-40 z-50">
        
        <div
          onClick={() => setSelectedCategory("All")}
          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
        >
          All
        </div>

        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => setSelectedCategory(cat.input)}
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
          >
            {cat.input}
          </div>
        ))}

      </div>
    </div>
  );
};

export default CategoryDropdown;