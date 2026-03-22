import React, { useState } from "react";

const ProductCard = ({ product, onDelete, onUpdate }) => {
  const [editMode, setEditMode] = useState(false);
  const [editedProduct, setEditedProduct] = useState(product);
  const [currentImage, setCurrentImage] = useState(0);
  const [newVariant, setNewVariant] = useState({ size: "", color: "", stock: "" });

  const isLowStock = (stock) => stock <= 5;

  const handleChange = (e) => setEditedProduct({ ...editedProduct, [e.target.name]: e.target.value });

  const toggleStatus = () => {
    const updated = { ...editedProduct, status: editedProduct.status === "active" ? "inactive" : "active" };
    setEditedProduct(updated);
    onUpdate(updated);
  };

  const nextImage = () => setCurrentImage(prev => prev === editedProduct.images.length - 1 ? 0 : prev + 1);
  const prevImage = () => setCurrentImage(prev => prev === 0 ? editedProduct.images.length - 1 : prev - 1);

  const handleVariantChange = (index, field, value) => {
    const updated = [...editedProduct.variants];
    updated[index][field] = field === "stock" ? Number(value) : value;
    setEditedProduct({ ...editedProduct, variants: updated });
  };

  const deleteVariant = (index) => setEditedProduct({ ...editedProduct, variants: editedProduct.variants.filter((_, i) => i !== index) });

  const addVariant = () => {
    if (!newVariant.size || !newVariant.color || !newVariant.stock) return alert("Fill all variant fields");
    setEditedProduct({ ...editedProduct, variants: [...editedProduct.variants, { ...newVariant, stock: Number(newVariant.stock) }] });
    setNewVariant({ size: "", color: "", stock: "" });
  };

  // ✅ NEW
  const getDiscountedPrice = () => {
    if (!editedProduct.discount) return editedProduct.price;
    return Math.round(
      editedProduct.price -
      (editedProduct.price * editedProduct.discount) / 100
    );
  };

  const saveEdit = () => {
    onUpdate({
      ...editedProduct,
      price: Number(editedProduct.price),
      discount: Number(editedProduct.discount) || 0 // ✅ NEW
    });
    setEditMode(false);
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-4 hover:shadow-2xl transition">

      {/* STATUS */}
      <div className="flex justify-between items-center mb-3">
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${editedProduct.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {editedProduct.status}
        </span>
        <button onClick={toggleStatus} className="text-sm bg-gray-200 px-3 py-1 rounded">Toggle</button>
      </div>

      {/* IMAGE */}
      {editedProduct.images?.length > 0 && (
        <div className="relative mb-3">
          <img src={editedProduct.images[currentImage]} alt="" className="w-full h-48 object-cover rounded-xl" />
          <button onClick={prevImage} className="absolute left-2 top-1/2 bg-black text-white px-2 rounded-full">‹</button>
          <button onClick={nextImage} className="absolute right-2 top-1/2 bg-black text-white px-2 rounded-full">›</button>

          {/* ✅ DISCOUNT BADGE */}
          {editedProduct.discount > 0 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
              {editedProduct.discount}% OFF
            </span>
          )}
        </div>
      )}

      {/* TITLE */}
      {editMode ? (
        <input name="title" value={editedProduct.title} onChange={handleChange} className="w-full mb-2 border px-2 py-1 rounded" />
      ) : (
        <h2 className="font-bold text-lg">{product.title}</h2>
      )}

      {/* PRICE */}
      {editMode ? (
        <>
          <input name="price" value={editedProduct.price} onChange={handleChange} className="w-full mb-2 border px-2 py-1 rounded" />

          {/* ✅ NEW */}
          <input name="discount" placeholder="Discount %" value={editedProduct.discount || ""} onChange={handleChange} className="w-full mb-2 border px-2 py-1 rounded" />
        </>
      ) : (
        <div>
          {editedProduct.discount > 0 ? (
            <>
              <p className="text-gray-400 line-through">PKR {editedProduct.price}</p>
              <p className="text-green-600 font-bold">PKR {getDiscountedPrice()}</p>
              <span className="text-sm text-red-500">{editedProduct.discount}% OFF</span>
            </>
          ) : (
            <p className="text-gray-600">PKR {editedProduct.price}</p>
          )}
        </div>
      )}

      {/* DESCRIPTION */}
      {editMode ? (
        <textarea name="description" value={editedProduct.description} onChange={handleChange} className="w-full mb-2 border px-2 py-1 rounded" rows={3} />
      ) : (
        <p className="text-gray-700 mb-2">{product.description}</p>
      )}

      {/* VARIANTS (UNCHANGED) */}
      <div className="mt-3">
        <h4 className="font-semibold mb-2">Variants</h4>
        <div className="flex flex-wrap gap-2 mb-2">
          {editedProduct.variants.map((v, i) => (
            <div key={i} className={`px-3 py-1 rounded-full text-sm border ${isLowStock(v.stock) ? "bg-red-100 text-red-600" : "bg-gray-100"}`}>
              {v.size} / {v.color} ({v.stock})
            </div>
          ))}
        </div>

        {editMode && editedProduct.variants.map((v, i) => (
          <div key={i} className="flex gap-2 mt-2">
            <input value={v.size} onChange={(e) => handleVariantChange(i, "size", e.target.value)} className="border px-1 rounded" />
            <input value={v.color} onChange={(e) => handleVariantChange(i, "color", e.target.value)} className="border px-1 rounded" />
            <input type="number" value={v.stock} onChange={(e) => handleVariantChange(i, "stock", e.target.value)} className="border px-1 rounded w-20" />
            <button onClick={() => deleteVariant(i)} className="bg-red-500 text-white px-2 rounded">X</button>
          </div>
        ))}

        {editMode && (
          <div className="flex gap-2 mt-2">
            <input placeholder="Size" value={newVariant.size} onChange={(e) => setNewVariant({ ...newVariant, size: e.target.value })} className="border px-1 rounded" />
            <input placeholder="Color" value={newVariant.color} onChange={(e) => setNewVariant({ ...newVariant, color: e.target.value })} className="border px-1 rounded" />
            <input type="number" placeholder="Stock" value={newVariant.stock} onChange={(e) => setNewVariant({ ...newVariant, stock: e.target.value })} className="border px-1 rounded w-20" />
            <button onClick={addVariant} className="bg-black text-white px-3 rounded">Add</button>
          </div>
        )}
      </div>

      {/* BUTTONS */}
      <div className="flex gap-2 mt-4">
        {editMode ? (
          <button onClick={saveEdit} className="bg-green-500 text-white px-3 py-1 rounded">Save</button>
        ) : (
          <button onClick={() => setEditMode(true)} className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
        )}
        <button onClick={() => onDelete(product.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
      </div>
    </div>
  );
};

export default ProductCard;