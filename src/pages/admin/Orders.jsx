import React, { useEffect, useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(data);
  }, []);

  const updateStatus = (id, newStatus) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: newStatus } : o
    );

    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Admin Orders Panel</h1>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((order) => (
        <div key={order.id} className="bg-white p-5 rounded-xl shadow mb-6">

          <div className="flex justify-between">
            <p><b>Order ID:</b> {order.id}</p>
            <p>{order.date}</p>
          </div>

          <p><b>Name:</b> {order.customer.firstName} {order.customer.lastName}</p>
          <p><b>Phone:</b> {order.customer.phone}</p>
          <p><b>City:</b> {order.customer.city}</p>

          <div className="mt-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{item.title} (x{item.quantity})</span>
                <span>PKR {item.price}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-4">
            <b>Total: PKR {order.total}</b>

            <select
              value={order.status}
              onChange={(e) => updateStatus(order.id, e.target.value)}
              className="border px-3 py-1 rounded"
            >
              <option>Pending</option>
              <option>Processing</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;