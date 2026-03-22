import React, { useEffect, useState } from "react";
import { getCatagories, getProducts, saveProducts } from "../../utils/storage";

const AddProduct = () => {
  const [catagories, setCatagories] = useState([]);
  const [images, setImages] = useState([]);
  const [product, setProduct] = useState({
    title: "",
    price: "",
    discount: "",
    catagory: "",
    description: "",
    status: "active"
  });

  const [variant, setVariant] = useState({ size: "", color: "", stock: "" });
  const [variants, setVariants] = useState([]);

  useEffect(() => {
    const loadCategories = () => setCatagories(getCatagories());
    loadCategories();
    window.addEventListener("focus", loadCategories);
    return () => window.removeEventListener("focus", loadCategories);
  }, []);

  const handleProductChange = (e) =>
    setProduct({ ...product, [e.target.name]: e.target.value });

  const handleVariantChange = (e) =>
    setVariant({ ...variant, [e.target.name]: e.target.value });

  // ✅ BASE64 IMAGE FIX (PERMANENT)
  const handleImages = (e) => {
    const files = Array.from(e.target.files);

    if (images.length + files.length > 8) {
      alert("Maximum 8 images allowed");
      return;
    }

    const readers = files.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((base64Images) => {
      setImages((prev) => [...prev, ...base64Images]);
    });
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const addVariants = () => {
    if (!variant.size || !variant.color || !variant.stock) {
      return alert("Please fill all variant fields");
    }

    setVariants([
      ...variants,
      {
        size: variant.size,
        color: variant.color,
        stock: Number(variant.stock)
      }
    ]);

    setVariant({ size: "", color: "", stock: "" });
  };

  const removeVariant = (index) =>
    setVariants(variants.filter((_, i) => i !== index));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (images.length === 0) return alert("Add at least 1 image");
    if (variants.length === 0) return alert("Add at least one variant");

    const products = getProducts();

    const newProduct = {
      id: Date.now(),
      ...product,
      price: Number(product.price),
      discount: Number(product.discount) || 0,
      images: images, // ✅ FINAL FIX
      variants
    };

    products.push(newProduct);
    saveProducts(products);

    window.dispatchEvent(new Event("productsUpdated"));

    // RESET
    setProduct({
      title: "",
      price: "",
      discount: "",
      catagory: "",
      description: "",
      status: "active"
    });

    setVariants([]);
    setImages([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-8">Add New Product</h1>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* PRODUCT INFO */}
          <div className="bg-gray-50 p-6 rounded-xl space-y-5">
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={product.title}
              onChange={handleProductChange}
              className="w-full border px-4 py-2 rounded-lg"
            />

            <div className="grid grid-cols-3 gap-4">
              <input
                type="number"
                name="price"
                placeholder="Price"
                value={product.price}
                onChange={handleProductChange}
                className="border px-4 py-2 rounded-lg"
              />

              <input
                type="number"
                name="discount"
                placeholder="Discount"
                value={product.discount}
                onChange={handleProductChange}
                className="border px-4 py-2 rounded-lg"
              />

              <select
                name="catagory"
                value={product.catagory}
                onChange={handleProductChange}
                className="border px-4 py-2 rounded-lg"
              >
                <option value="">Select Category</option>
                {catagories.map((c) => (
                  <option key={c.id} value={c.input}>
                    {c.input}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={product.description}
              onChange={handleProductChange}
              className="w-full border px-4 py-2 rounded-lg"
            />
          </div>

          {/* IMAGES */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <input type="file" multiple accept="image/*" onChange={handleImages} />

            <div className="flex gap-4 mt-4 flex-wrap">
              {images.map((img, i) => (
                <div key={i} className="relative">
                  <img
                    src={img}
                    alt=""
                    className="w-24 h-24 object-cover rounded"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white px-2 text-xs"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* VARIANTS */}
          <div className="bg-gray-50 p-6 rounded-xl">

            <div className="grid grid-cols-3 gap-4">

              {/* ✅ SIZE DROPDOWN FIX */}
              <select
                name="size"
                value={variant.size}
                onChange={handleVariantChange}
                className="border px-3 py-2 rounded-lg"
              >
                <option value="">Select Size</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
              </select>

              <input
                name="color"
                placeholder="Color"
                value={variant.color}
                onChange={handleVariantChange}
                className="border px-3 py-2 rounded-lg"
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={variant.stock}
                onChange={handleVariantChange}
                className="border px-3 py-2 rounded-lg"
              />
            </div>

            <button
              type="button"
              onClick={addVariants}
              className="mt-3 bg-black text-white px-4 py-2 rounded-lg"
            >
              Add Variant
            </button>

            {/* VARIANT LIST */}
            {variants.length > 0 && (
              <div className="mt-4 space-y-2">
                {variants.map((v, i) => (
                  <div key={i} className="flex justify-between bg-white p-3 rounded border">
                    <span>{v.size} / {v.color} (Stock: {v.stock})</span>
                    <button onClick={() => removeVariant(i)} className="text-red-500">Delete</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="w-full bg-green-600 text-white py-3 rounded-xl">
            Save Product
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;