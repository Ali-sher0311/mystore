import React, { useEffect, useState } from 'react'
import logo from '../imgs/newlogo1.webp'
import "remixicon/fonts/remixicon.css";
import { Link, useNavigate } from "react-router-dom";
import { CircleUserRound, TableOfContents, X } from 'lucide-react';
import { getGuestCart, getCatagories } from '../utils/storage';

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const cart = getGuestCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(count);

    const cats = getCatagories();
    setCategories(cats);

    const handleStorageChange = () => {
      const updatedCart = getGuestCart();
      const updatedCount = updatedCart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(updatedCount);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim() !== "") {
        navigate(`/search?q=${search}`);
      }
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  return (
    // ✅ NAVBAR KO TOP LAYER PE LE AYA
    <header className="w-full border-b border-gray-800 bg-[#0f172a] text-white shadow-xl relative z-[9999]">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-4">
          <button className="md:hidden" onClick={() => setOpen(true)}>
            <TableOfContents size={30} />
          </button>

          <Link to="/">
            <img src={logo} alt="logo" className="h-14 md:h-20" />
          </Link>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-12 text-gray-300">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/shop">Shop</Link>

          {/* ✅ FINAL DROPDOWN FIX */}
          <div className="relative group">
            <span>Categories</span>

            <div className="absolute hidden group-hover:block bg-white text-black mt-2 w-44 rounded shadow z-[9999]">
              <Link to="/shop?category=All" className="block px-4 py-2">All</Link>

              {categories.map((cat) => (
                <Link key={cat.id} to={`/shop?category=${cat.input}`} className="block px-4 py-2">
                  {cat.input}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/contact">Contact</Link>
        </nav>

        {/* RIGHT */}
        <div className="flex items-center gap-5">

          {/* SEARCH */}
          <div className="hidden md:flex items-center bg-gray-800 rounded-full px-4 py-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none px-3 w-44"
            />
            <button
              onClick={() => navigate(`/search?q=${search}`)}
              className="bg-yellow-400 text-black px-4 py-2 rounded-full"
            >
              Search
            </button>
          </div>

          {/* CART */}
          <Link to="/cart" className="relative">
            <i className="ri-shopping-cart-line text-2xl"></i>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/login">
            <CircleUserRound size={30} />
          </Link>
        </div>
      </div>

      {/* SIDEBAR */}
      <div className={`fixed top-0 left-0 h-full w-72 bg-[#0f172a] z-50 transform ${open ? "translate-x-0" : "-translate-x-full"} transition`}>

        <div className="flex justify-end p-4">
          <X onClick={() => setOpen(false)} />
        </div>

        <div className="flex flex-col gap-6 px-6">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/shop" onClick={() => setOpen(false)}>Shop</Link>

          {categories.map((cat) => (
            <Link key={cat.id} to={`/shop?category=${cat.input}`} onClick={() => setOpen(false)}>
              {cat.input}
            </Link>
          ))}

          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      </div>

      {open && <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black/50"></div>}
    </header>
  )
}

export default Navbar;