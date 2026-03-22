import React, { useEffect, useState, useRef } from "react";
import img1 from '../imgs/img1.webp'
import img2 from '../imgs/img2.webp'
import img3 from '../imgs/img3.webp'
import img4 from '../imgs/img4.webp'
import { useNavigate } from "react-router-dom";
import { Quote, Flame } from 'lucide-react';
import { getProducts } from "../utils/storage";
import UserProductCard from "../components/UserProductCard";

const images = [img1, img2, img3, img4];

const Home = () => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  const [categories, setCategories] = useState([]);
  const [trending, setTrending] = useState([]);
  const scrollRef = useRef();
  const intervalRef = useRef();

  // HERO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // LOAD DATA
  useEffect(() => {
    const products = getProducts();

    // categories
    const uniqueCats = [...new Set(products.map((p) => p.catagory))];

    const formatted = uniqueCats.map((cat, i) => ({
      id: i,
      name: cat,
      img: [img2, img3, img4][i % 3],
    }));

    setCategories(formatted);

    // trending
    const activeProducts = products.filter(p => p.status === "active");
    setTrending(activeProducts.slice(0, 6));

  }, []);

  const infiniteCategories = [...categories, ...categories];

  // AUTO SCROLL
  useEffect(() => {
    const container = scrollRef.current;

    intervalRef.current = setInterval(() => {
      if (!container) return;

      container.scrollLeft += 1;

      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }

    }, 20);

    return () => clearInterval(intervalRef.current);
  }, [categories]);

  const handleMouseEnter = () => clearInterval(intervalRef.current);

  const handleMouseLeave = () => {
    const container = scrollRef.current;

    intervalRef.current = setInterval(() => {
      if (!container) return;

      container.scrollLeft += 1;

      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }

    }, 20);
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div>

      {/* 🔥 HERO SECTION (FIXED - CONTENT BACK) */}
      <div className="relative h-[600px] w-full overflow-hidden">

        {/* IMAGES */}
        {images.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={img} className="w-full h-full object-cover" />
          </div>
        ))}

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        {/* 🔥 CONTENT BACK */}
        <div className="absolute inset-0 flex items-center px-10 md:px-20">
          <div className="max-w-xl text-white space-y-6">

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Elevate Your Style <br />
              <span className="text-gray-300">
                With Premium Designs
              </span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl">
              Discover curated collections crafted for modern trends.  
              Limited time offers available now.
            </p>

            <div className="flex gap-4">

              <button
                onClick={() => navigate("/shop")}
                className="px-7 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition"
              >
                Shop Now
              </button>

              <button
                onClick={() => navigate("/shop")}
                className="px-7 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 transition"
              >
                Explore
              </button>

            </div>

          </div>
        </div>

      </div>

      {/* QUOTE */}
      <div className="py-20 px-6 md:px-20 bg-[#f9f9f9] flex justify-center">
        <div className="max-w-3xl text-center">
          <div className="flex justify-center mb-6 text-5xl text-gray-300">
            <Quote />
          </div>

          <h1 className="text-2xl md:text-4xl font-semibold text-gray-800">
            "Fashion is the armor to survive reality."
          </h1>

          <p className="mt-6 text-gray-600">
            At <b>Rida & Kashif</b>, we create clothing that celebrates tradition.
          </p>

          <span className="mt-8 block text-sm tracking-[0.3em] text-gray-500 uppercase">
            ✦ Rida & Kashif
          </span>
        </div>
      </div>

      {/* CATEGORY */}
      <div className="py-20 px-6 md:px-20 bg-gradient-to-b from-white to-gray-100">
        <h1 className="text-4xl font-bold mb-14 text-center">
          Shop by Category
        </h1>

        <div
          className="relative group"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >

          <button onClick={scrollLeft} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition">
            ◀
          </button>

          <button onClick={scrollRight} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition">
            ▶
          </button>

          <div ref={scrollRef} className="flex gap-8 overflow-x-auto no-scrollbar px-2">
            {infiniteCategories.map((cat, i) => (
              <div key={i} className="min-w-[260px] h-[300px] relative rounded-3xl overflow-hidden group">
                <img src={cat.img} className="w-full h-full object-cover group-hover:scale-110 transition" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <h2 className="text-xl font-semibold mb-2">
                    {cat.name}
                  </h2>

                  <button
                    onClick={() => navigate(`/shop?category=${cat.name}`)}
                    className="bg-white text-black px-4 py-2 rounded-full text-sm"
                  >
                    Explore →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* TRENDING */}
      <div className="py-20 px-6 md:px-20 bg-white">

        <div className="text-center mb-10">
          <div className="flex justify-center items-center gap-3 text-2xl text-red-500 mb-2">
            <Flame />
            <h1 className="text-3xl font-bold text-black">Trending Now</h1>
            <Flame />
          </div>

          <p className="text-gray-500 text-lg">
            Discover what's hot this season
          </p>
        </div>

        {trending.length === 0 ? (
          <div className="text-center text-gray-400 text-lg">
            No Products Found
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {trending.map((product) => (
              <UserProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default Home;