import React, { useEffect, useState } from "react";
import { getCatagories, saveCatagories } from "../../utils/storage";

const AddCategory = () => {
  const [input, setInput] = useState("");
  const [catagories, setCatagories] = useState([]);

  useEffect(() => {
    setCatagories(getCatagories());
  }, []);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!input.trim()) return alert("Please enter a category");

    const newCatagory = { id: Date.now(), input };
    const updated = [...catagories, newCatagory];

    setCatagories(updated);
    saveCatagories(updated);
    setInput("");
  };

  const deleteCategory = (id) => {
    const updated = catagories.filter((cat) => cat.id !== id);
    setCatagories(updated);
    saveCatagories(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
          Add Category
        </h1>

        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          <input
            type="text"
            value={input}
            placeholder="Enter Category"
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/10 outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-indigo-500/30"
          >
            Add Category
          </button>
        </form>

        <div className="mt-8">
          <h2 className="text-xl font-semibold text-white mb-4">Categories</h2>
          {catagories.length === 0 ? (
            <p className="text-gray-400 text-sm">No categories added</p>
          ) : (
            <div className="space-y-3">
              {catagories.map((cat) => (
                <div key={cat.id} className="flex justify-between items-center bg-white/10 px-4 py-2 rounded-lg">
                  <span className="text-white">{cat.input}</span>
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="bg-red-500 text-white text-sm px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddCategory;