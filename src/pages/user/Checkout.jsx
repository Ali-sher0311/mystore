import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getGuestId } from "../../utils/storage";
import { updatedStock } from "../../utils/stock";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const cart = location.state?.cart || [];

  const [form, setForm] = useState({
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Pakistan",
    paymentMethod: "cod",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 TOTAL
  const total = cart.reduce((sum, item) => {
    const price = item.discount
      ? Math.round(item.price - (item.price * item.discount) / 100)
      : item.price;

    return sum + price * item.quantity;
  }, 0);

  // 🔥 ORDER SUBMIT
  const handleOrder = () => {
    if (
      !form.email ||
      !form.firstName ||
      !form.address ||
      !form.city ||
      !form.phone
    ) {
      alert("Please fill all required fields ❌");
      return;
    }

    // 🧾 SAVE ORDER (basic)
    const order = {
      id: Date.now(),
      items: cart,
      customer: form,
      total,
      date: new Date().toLocaleString(),
    };

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, order])
    );

    // 🧹 CLEAR CART
    const guestId = getGuestId();
    localStorage.removeItem(`cart-${guestId}`);

    alert("Order Placed Successfully ✅");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 lg:px-20">

      <h1 className="text-3xl font-bold mb-8">Secure Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">

          {/* CONTACT */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-4">Contact Information</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input name="email" placeholder="Email *"
                onChange={handleChange} className="border p-3 rounded-lg"/>

              <input name="phone" placeholder="+92 XXX XXXXXXX *"
                onChange={handleChange} className="border p-3 rounded-lg"/>
            </div>
          </div>

          {/* SHIPPING */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-4">Shipping Address</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input name="firstName" placeholder="First Name *"
                onChange={handleChange} className="border p-3 rounded-lg"/>

              <input name="lastName" placeholder="Last Name"
                onChange={handleChange} className="border p-3 rounded-lg"/>
            </div>

            <input name="address" placeholder="Street Address *"
              onChange={handleChange}
              className="border p-3 rounded-lg w-full mt-4"/>

            <input name="apartment" placeholder="Apartment, suite, etc (optional)"
              onChange={handleChange}
              className="border p-3 rounded-lg w-full mt-4"/>

            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <input name="city" placeholder="City *"
                onChange={handleChange} className="border p-3 rounded-lg"/>

              <input name="state" placeholder="Province"
                onChange={handleChange} className="border p-3 rounded-lg"/>

              <input name="postalCode" placeholder="Postal Code"
                onChange={handleChange} className="border p-3 rounded-lg"/>
            </div>

            <input name="country"
              value="Pakistan"
              readOnly
              className="border p-3 rounded-lg w-full mt-4 bg-gray-100"/>
          </div>

          {/* PAYMENT */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-4">Payment Method</h2>

            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="radio" name="paymentMethod" value="cod"
                  checked={form.paymentMethod === "cod"}
                  onChange={handleChange}/>
                Cash on Delivery
              </label>

              <label className="flex items-center gap-3">
                <input type="radio" name="paymentMethod" value="card"
                  onChange={handleChange}/>
                Credit / Debit Card (Coming Soon)
              </label>
            </div>
          </div>

          {/* NOTES */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-4">Order Notes</h2>

            <textarea
              name="notes"
              placeholder="Any special instructions..."
              onChange={handleChange}
              className="border p-3 rounded-lg w-full"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-white p-6 rounded-2xl shadow h-fit sticky top-6">

          <h2 className="font-bold mb-6">Order Summary</h2>

          {cart.map((item, i) => (
            <div key={i} className="flex gap-4 mb-4">
              <img src={item.images?.[0]}
                className="w-16 h-16 rounded object-cover"/>

              <div className="flex-1">
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-gray-500">
                  Qty: {item.quantity}
                </p>
              </div>

              <p className="font-semibold">
                PKR {(
                  item.discount
                    ? Math.round(item.price - (item.price * item.discount) / 100)
                    : item.price
                ) * item.quantity}
              </p>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>PKR {total.toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-green-500 mt-2">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="flex justify-between mt-4 text-xl font-bold">
            <span>Total</span>
            <span>PKR {total.toLocaleString()}</span>
          </div>

          <button
            onClick={handleOrder}
            className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-900"
          >
            COMPLETE ORDER
          </button>

          {/* 🔥 RETURN BUTTON */}
          <button
            onClick={() => navigate("/shop")}
            className="w-full mt-3 border py-3 rounded-xl hover:bg-gray-100"
          >
            Return to Exhibition
          </button>

        </div>

      </div>
    </div>
  );
};

export default Checkout;