import React, { useState } from "react";
import { Mail, Lock, Phone } from "lucide-react";

const UserLogin = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const getUsers = () =>
    JSON.parse(localStorage.getItem("users")) || [];

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();
    const users = getUsers();

    const user = users.find(
      (u) =>
        u.email === loginData.email &&
        u.password === loginData.password
    );

    if (!user) return setError("Invalid email or password");

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "/dashboard";
  };

  // SIGNUP
  const handleSignup = (e) => {
    e.preventDefault();
    const users = getUsers();

    if (
      !signupData.firstName ||
      !signupData.lastName ||
      !signupData.email ||
      !signupData.password ||
      !signupData.confirmPassword
    ) {
      return setError("Please fill all fields");
    }

    if (signupData.password !== signupData.confirmPassword) {
      return setError("Passwords do not match");
    }

    if (users.find((u) => u.email === signupData.email)) {
      return setError("Email already exists");
    }

    const updatedUsers = [...users, signupData];
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.setItem("currentUser", JSON.stringify(signupData));
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 relative overflow-hidden">

      {/* 🌌 SOFT BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fafafa] via-[#f5f5f5] to-[#eeeeee]"></div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(212,175,55,0.15),transparent_40%),radial-gradient(circle_at_85%_30%,rgba(0,0,0,0.08),transparent_40%)]"></div>

      {/* ================= LEFT SIDE ================= */}
      <div className="relative flex flex-col justify-center px-10 md:px-20">

        {/* ✨ SOFT GOLD GRADIENT TEXT */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#dabe64] via-[#2b2309] to-[#1a1a1a] bg-clip-text text-transparent">
          Rida & Kashif
        </h1>

        <p className="text-gray-600 mb-10 max-w-md leading-relaxed text-lg">
          Discover premium fashion and style. Crafted with elegance and designed
          for modern women who value quality and comfort.
        </p>

        {/* FEATURES (UNCHANGED but improved) */}
        <div className="space-y-5">

          {[
            {
              icon: "✨",
              title: "Premium Quality",
              desc: "Handpicked luxury collections",
            },
            {
              icon: "🚀",
              title: "Fast Delivery",
              desc: "Quick & secure shipping",
            },
            {
              icon: "💎",
              title: "Exclusive Offers",
              desc: "Early access & discounts",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/30 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="text-2xl">{item.icon}</div>
              <div>
                <h2 className="font-semibold text-gray-800">
                  {item.title}
                </h2>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className="relative flex items-center justify-center p-6 md:p-10">

        <div className="w-full max-w-md bg-white/40 backdrop-blur-2xl border border-white/30 rounded-3xl p-8 shadow-xl">

          <h2 className="text-3xl font-semibold mb-2 text-gray-800">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          <p className="text-gray-600 mb-6 text-sm">
            {isLogin
              ? "Login to continue shopping"
              : "Start your fashion journey"}
          </p>

          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          {/* LOGIN */}
          {isLogin ? (
            <form onSubmit={handleLogin} className="space-y-4">

              <div className="relative">
                <Mail className="absolute top-3 left-3 text-gray-400" size={18} />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37] outline-none"
                  onChange={(e) =>
                    setLoginData({ ...loginData, email: e.target.value })
                  }
                />
              </div>

              <div className="relative">
                <Lock className="absolute top-3 left-3 text-gray-400" size={18} />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37] outline-none"
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                />
              </div>

              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#1a1a1a] text-white font-medium hover:opacity-90 transition">
                LOGIN
              </button>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <span
                  onClick={() => {
                    setIsLogin(false);
                    setError("");
                  }}
                  className="text-[#d4af37] font-medium cursor-pointer"
                >
                  Sign Up
                </span>
              </p>

            </form>
          ) : (
            /* SIGNUP */
            <form onSubmit={handleSignup} className="space-y-4">

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-1/2 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37]"
                  onChange={(e) =>
                    setSignupData({ ...signupData, firstName: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-1/2 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37]"
                  onChange={(e) =>
                    setSignupData({ ...signupData, lastName: e.target.value })
                  }
                />
              </div>

              <div className="relative">
                <Phone className="absolute top-3 left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Phone (Optional)"
                  className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37]"
                  onChange={(e) =>
                    setSignupData({ ...signupData, phone: e.target.value })
                  }
                />
              </div>

              <div className="relative">
                <Mail className="absolute top-3 left-3 text-gray-400" size={18} />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37]"
                  onChange={(e) =>
                    setSignupData({ ...signupData, email: e.target.value })
                  }
                />
              </div>

              <div className="relative">
                <Lock className="absolute top-3 left-3 text-gray-400" size={18} />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37]"
                  onChange={(e) =>
                    setSignupData({ ...signupData, password: e.target.value })
                  }
                />
              </div>

              <div className="relative">
                <Lock className="absolute top-3 left-3 text-gray-400" size={18} />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-gray-200 focus:ring-2 focus:ring-[#d4af37]"
                  onChange={(e) =>
                    setSignupData({
                      ...signupData,
                      confirmPassword: e.target.value,
                    })
                  }
                />
              </div>

              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#1a1a1a] text-white font-medium hover:opacity-90 transition">
                CREATE ACCOUNT
              </button>

              <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                <span
                  onClick={() => {
                    setIsLogin(true);
                    setError("");
                  }}
                  className="text-[#d4af37] font-medium cursor-pointer"
                >
                  Login
                </span>
              </p>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserLogin;