import React from "react";
import { Link, Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <div className="w-64 bg-black text-white p-5 space-y-4">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <Link to="/admin/orders" className="block hover:text-yellow-400">
          Orders
        </Link>

        <Link to="/admin/add-product" className="block hover:text-yellow-400">
          Add Product
        </Link>

        <Link to="/admin/add-category" className="block hover:text-yellow-400">
          Add Category
        </Link>
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;