import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Invoice = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const order = state?.order;

  if (!order) return <div>No Invoice Found</div>;

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-2xl font-bold mb-4">Invoice</h1>

        <p><b>Order ID:</b> {order.id}</p>
        <p><b>Date:</b> {order.date}</p>

        <hr className="my-4"/>

        <p><b>Name:</b> {order.customer.firstName}</p>
        <p><b>Email:</b> {order.customer.email}</p>
        <p><b>City:</b> {order.customer.city}</p>

        <hr className="my-4"/>

        {order.items.map((item, i) => (
          <div key={i} className="flex justify-between">
            <span>{item.title} x {item.quantity}</span>
            <span>PKR {item.price}</span>
          </div>
        ))}

        <hr className="my-4"/>

        <h2 className="text-xl font-bold">
          Total: PKR {order.total}
        </h2>

        <button
          onClick={() => window.print()}
          className="mt-6 bg-black text-white px-5 py-2 rounded"
        >
          Download PDF
        </button>

        <button
          onClick={() => navigate("/shop")}
          className="mt-3 ml-3 border px-5 py-2 rounded"
        >
          Back to Shop
        </button>
      </div>
    </div>
  );
};

export default Invoice;