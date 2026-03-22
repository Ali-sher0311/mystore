import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../utils/storage";
import { addToGuestCart } from "../utils/storage";


const ProductDetail = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const products = getProducts();
    const found = products.find((p) => p.id === Number(id));
    setProduct(found);

    if (found?.variants?.length > 0) {
      setSelectedSize(found.variants[0].size);
      setSelectedColor(found.variants[0].color);
      setSelectedVariant(found.variants[0]);
    }
  }, [id]);

  useEffect(() => {
    if (product && selectedSize && selectedColor) {
      const variant = product.variants.find(
        (v) => v.size === selectedSize && v.color === selectedColor
      );
      setSelectedVariant(variant);
    }
  }, [selectedSize, selectedColor, product]);

  if (!product) return <div>Loading...</div>;

  const discountedPrice = product.discount
    ? Math.round(product.price - (product.price * product.discount) / 100)
    : product.price;

  const sizes = [...new Set(product.variants.map((v) => v.size))];
  const colors = product.variants
    .filter((v) => v.size === selectedSize)
    .map((v) => v.color);

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 bg-white p-6 rounded-3xl shadow-lg">
        {/* 🔥 LEFT SIDE (IMAGES) */}
        <div>
          <div className="rounded-2xl overflow-hidden">
           <img
  src={product.images?.[selectedImage]}
  className="w-full h-[500px] object-cover"
/>
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-3 mt-4">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setSelectedImage(i)}
                className={`w-20 h-20 object-cover rounded-xl cursor-pointer border ${
                  selectedImage === i ? "border-black" : "border-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 🔥 RIGHT SIDE (DETAILS) */}
        <div className="space-y-6">
          {/* CATEGORY */}
          <p className="text-sm tracking-widest text-gray-400 uppercase">
            {product.catagory}
          </p>

          {/* TITLE */}
          <h1 className="text-4xl font-bold leading-tight">{product.title}</h1>

          {/* PRICE */}
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-black">PKR {discountedPrice}</span>
            {product.discount > 0 && (
              <span className="text-lg line-through text-gray-400">PKR {product.price}</span>
            )}
          </div>

          {/* FEATURES */}
          <div className="flex gap-6 bg-gray-100 p-4 rounded-xl text-sm font-medium">
            <span>✔ Premium Fabric</span>
            <span>⚡ Artisan Crafted</span>
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* SIZE */}
          <div>
            <h3 className="font-semibold mb-2">Select Size</h3>
            <div className="flex gap-2 flex-wrap">
              {sizes.map((size, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedSize(size);
                    setSelectedColor(null); // reset color
                  }}
                  className={`px-4 py-2 border rounded-lg font-medium ${
                    selectedSize === size ? "bg-black text-white" : "bg-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          {selectedSize && (
            <div>
              <h3 className="font-semibold mb-2">Select Color</h3>
              <div className="flex gap-3 flex-wrap">
                {colors.map((color, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full cursor-pointer border-2 ${
                      selectedColor === color ? "border-black scale-110" : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color }}
                  ></div>
                ))}
              </div>
            </div>
          )}

          {/* STOCK */}
          {selectedVariant && (
            <p className="text-sm text-gray-500">Stock: {selectedVariant.stock}</p>
          )}

          {/* QUANTITY + BUTTON */}
          <div className="flex items-center gap-4">
            {/* QUANTITY */}
            <div className="flex items-center border rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                className="px-4 py-2 bg-gray-100"
              >
                -
              </button>
              <span className="px-5">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 bg-gray-100"
              >
                +
              </button>
            </div>

            {/* ADD TO CART */}
           <button
  onClick={() => {
    if (!selectedVariant) return alert("Please select size and color");

    addToGuestCart({
      id: product.id,
      title: product.title,
      catagory: product.catagory,
      images: product.images,
      price: product.price,
      discount: product.discount,
      quantity: quantity,
      selectedSize: selectedSize,
      selectedColor: selectedColor,
    });

    alert("Added to collection!");
  }}
  className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
>
  🛒 ADD TO COLLECTION
</button>
          </div>

          {/* EXTRA INFO */}
          <div className="flex justify-between text-sm text-gray-500 pt-6 border-t">
            <span>🚚 Express Delivery</span>
            <span>🔒 Secure Payment</span>
            <span>🔄 Easy Returns</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;