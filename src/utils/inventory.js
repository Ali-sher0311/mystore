import { getProducts, saveProducts } from "./storage";
export const updatedStock = (productId, size, color, quantity) => {
  const products = getProducts();
  const updated = products.map((product) => {
    if (product.id !== productId) return product;
    return {
      ...product,
      variants: product.variants.map((v) => {
        if (v.size === size && v.color === color) {
          if (v.stock < quantity) {
            throw new Error("Not enough stock");
          }
          return {
            ...v,
            stock: v.stock - quantity,
          };
        }
        return v;
      }),
    };
    return product;
  });
  saveProducts(updated);
};
