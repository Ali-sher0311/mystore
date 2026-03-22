import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Music2, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative text-white border-t border-amber-400 overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#0f172a] to-[#0b1220] animate-gradient"></div>

      <div className="relative z-10">
        
        {/* Top Section */}
        <div className="w-full px-6 md:px-16 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              <Link to="/">
                <span className="bg-gray-300 text-black px-3 py-1 rounded hover:bg-amber-400 transition">
                  Rida & Kashaf
                </span>
              </Link>
            </h2>

            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium fashion — sarees, kurtas, scarfs, jackets & frocks.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              <Link to="/">
                <div className="border border-amber-400 p-2 rounded-full 
                hover:bg-amber-400 hover:text-black 
                hover:shadow-[0_0_15px_rgba(251,191,36,0.7)]
                transition duration-300">
                  <Instagram size={18} />
                </div>
              </Link>

              <Link to="/">
                <div className="border border-amber-400 p-2 rounded-full 
                hover:bg-amber-400 hover:text-black 
                hover:shadow-[0_0_15px_rgba(251,191,36,0.7)]
                transition duration-300">
                  <Facebook size={18} />
                </div>
              </Link>

              <Link to="/">
                <div className="border border-amber-400 p-2 rounded-full 
                hover:bg-amber-400 hover:text-black 
                hover:shadow-[0_0_15px_rgba(251,191,36,0.7)]
                transition duration-300">
                  <Music2 size={18} />
                </div>
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-5 tracking-widest text-sm">
              CATEGORIES
            </h3>
            <ul className="space-y-3 text-gray-400">
              {[
                "Saree wear",
                "Kurta wears",
                "Scarfs and dupattas",
                "Eastern Wear",
                "Jackets",
                "Frocks",
                "Gowns",
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    to="/"
                    className="relative inline-block hover:text-amber-300 transition duration-300
                    after:content-[''] after:absolute after:left-0 after:-bottom-1
                    after:w-0 after:h-[2px] after:bg-gradient-to-r 
                    after:from-amber-300 after:to-yellow-400
                    after:transition-all after:duration-300
                    hover:after:w-full"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-5 tracking-widest text-sm">
              QUICK LINKS
            </h3>
            <ul className="space-y-3 text-gray-400">
              {[
                "Privacy Policy",
                "Terms of Service",
                "Shipping Info",
                "Returns",
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    to="/"
                    className="relative inline-block hover:text-amber-300 transition duration-300
                    after:content-[''] after:absolute after:left-0 after:-bottom-1
                    after:w-0 after:h-[2px] after:bg-gradient-to-r 
                    after:from-amber-300 after:to-yellow-400
                    after:transition-all after:duration-300
                    hover:after:w-full"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-5 tracking-widest text-sm">
              CONTACT
            </h3>

            <Link to="/" className="block text-gray-400 mb-2 hover:text-amber-300 transition">
              ridakashaf@gmail.com
            </Link>

            <Link to="/" className="block text-gray-400 hover:text-amber-300 transition">
              03298986786 | 03160210464
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-400/30 px-6 md:px-16 py-5 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© 2026 Rida & Kashaf. All rights reserved.</p>

          <Link to="/" className="mt-2 md:mt-0 hover:text-amber-300 transition">
            Rida & Kashaf — Premium fashion & signature wear
          </Link>
        </div>

      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/923298986786"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg
        hover:scale-110 hover:shadow-[0_0_25px_rgba(34,197,94,0.7)]
        transition duration-300 z-20"
      >
        <MessageCircle className="text-white" />
      </a>

      {/* Animation */}
      <style>{`
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientMove 8s ease infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

    </footer>
  );
};

export default Footer;