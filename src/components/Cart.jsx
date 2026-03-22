import React, { useState, useEffect } from "react";
import { getGuestCart, getGuestId } from "../utils/storage";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState(""); // 🔥 NEW
  const [discount, setDiscount] = useState(0); // 🔥 NEW
  const navigate = useNavigate();

  useEffect(() => {
    setCart(getGuestCart());
  }, []);

  // 🔥 REMOVE ITEM
  const handleRemove = (index) => {
    const guestId = getGuestId();

    const updatedCart = [...cart];
    updatedCart.splice(index, 1);

    localStorage.setItem(`cart-${guestId}`, JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  // 🔥 UPDATE CART IN STORAGE
  const updateCartStorage = (updatedCart) => {
    const guestId = getGuestId();
    localStorage.setItem(`cart-${guestId}`, JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  // 🔥 INCREASE QTY
  const increaseQty = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity += 1;
    updateCartStorage(updatedCart);
  };

  // 🔥 DECREASE QTY
  const decreaseQty = (index) => {
    const updatedCart = [...cart];

    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
    } else {
      updatedCart.splice(index, 1);
    }

    updateCartStorage(updatedCart);
  };

  // 🔥 TOTAL CALCULATION
  const total = cart.reduce((sum, item) => {
    const price = item.discount
      ? Math.round(item.price - (item.price * item.discount) / 100)
      : item.price;

    return sum + price * item.quantity;
  }, 0);

  // 🔥 APPLY COUPON
  const applyCoupon = () => {
    if (coupon.toLowerCase() === "rida10") {
      setDiscount(10);
    } else if (coupon.toLowerCase() === "kashif20") {
      setDiscount(20);
    } else {
      setDiscount(0);
      alert("Invalid Coupon ❌");
    }
  };

  const finalTotal = Math.round(total - (total * discount) / 100);

  // ✅ EMPTY STATE
  if (cart.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">

          <div className="text-yellow-500 text-5xl mb-4">👜</div>

          <h1 className="text-2xl font-bold mb-2">GALLERY EMPTY</h1>

          <p className="text-gray-500 mb-6">
            Your personal collection awaits its first masterpiece. <br />
            Explore our latest arrivals to begin.
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            BEGIN SHOPPING →
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-3xl font-bold mb-6">Your Collection</h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* LEFT - CART ITEMS */}
        <div className="md:col-span-2 space-y-4">

          {cart.map((item, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-xl shadow flex gap-6 items-center"
            >
              {/* IMAGE */}
              <img
                src={item.images?.[0]}
                className="w-28 h-28 object-cover rounded-lg"
              />

              {/* INFO */}
              <div className="flex-1">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="text-sm text-gray-500">{item.catagory}</p>

                <p className="text-sm mt-1">Size: {item.selectedSize}</p>
                <p className="text-sm">Color: {item.selectedColor}</p>

                {/* 🔥 QUANTITY CONTROLS */}
                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => decreaseQty(i)}
                    className="w-8 h-8 bg-gray-200 rounded-full"
                  >
                    -
                  </button>

                  <span className="font-medium">{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(i)}
                    className="w-8 h-8 bg-black text-white rounded-full"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* PRICE */}
              <div className="font-bold text-lg">
                Rs{" "}
                {item.discount
                  ? Math.round(
                      item.price - (item.price * item.discount) / 100
                    )
                  : item.price}
              </div>

              {/* REMOVE */}
              <button
                onClick={() => handleRemove(i)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Dismiss
              </button>
            </div>
          ))}

        </div>

        {/* RIGHT - SUMMARY BOX */}
        <div className="bg-white rounded-2xl shadow-xl p-6 h-fit sticky top-6">

          <h2 className="text-xl font-semibold mb-6">
            Summary
          </h2>

          <div className="flex justify-between mb-3 text-gray-600">
            <span>Collection Value</span>
            <span>PKR {total.toLocaleString()}</span>
          </div>

          <div className="flex justify-between mb-3 text-gray-600">
            <span>Logistics Fee</span>
            <span className="text-green-500">Complimentary</span>
          </div>

          {/* 🔥 COUPON */}
          <div className="mt-6">
            <p className="text-sm text-gray-500 mb-2">Exhibition Code</p>

            <div className="flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="ENTER CODE"
                className="flex-1 border rounded-lg px-3 py-2 outline-none"
              />
              <button
                onClick={applyCoupon}
                className="bg-black text-white px-4 rounded-lg"
              >
                Apply
              </button>
            </div>
          </div>

          {/* 🔥 DISCOUNT SHOW */}
          {discount > 0 && (
            <div className="flex justify-between mt-4 text-green-600">
              <span>Discount ({discount}%)</span>
              <span>- PKR {Math.round((total * discount) / 100)}</span>
            </div>
          )}

          <div className="flex justify-between mt-6 text-lg font-semibold border-t pt-4">
            <span>Total Statement</span>
            <span>PKR {finalTotal.toLocaleString()}</span>
          </div>

          <button
  onClick={() => navigate("/checkout", { state: { cart } })}
  className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-900 transition"
>
  Proceed to Checkout →
</button>

          <button
            onClick={() => navigate("/shop")}
            className="w-full mt-3 border py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Return to Exhibition
          </button>

        </div>

      </div>

    </div>
  );
};

export default CartPage;