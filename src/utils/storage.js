export const getCatagories = ()=>{
    const data = localStorage.getItem("catagories") 
    return data ? JSON.parse(data) : []
}
export const saveCatagories = (data)=>{
    localStorage.setItem("catagories",JSON.stringify(data))
}
export const getProducts = ()=>{
    const data =  localStorage.getItem('products')
    return data ? JSON.parse(data) : []
}
export const saveProducts = (data)=>{
   localStorage.setItem("products",JSON.stringify(data))
} 
// utils/storage.js

export const getGuestId = () => {
  let guestId = localStorage.getItem("guestId");
  if (!guestId) {
    guestId = "guest-" + Date.now(); // unique guest ID
    localStorage.setItem("guestId", guestId);
  }
  return guestId;
};

export const getGuestCart = () => {
  const guestId = getGuestId();
  const cart = JSON.parse(localStorage.getItem(`cart-${guestId}`)) || [];
  return cart;
};

export const addToGuestCart = (product) => {
  const guestId = getGuestId();
  const cart = getGuestCart();

  // Check if same product variant already exists
  const existingIndex = cart.findIndex(
    (item) =>
      item.id === product.id &&
      item.selectedSize === product.selectedSize &&
      item.selectedColor === product.selectedColor
  );

  if (existingIndex > -1) {
    // If already exists, update quantity
    cart[existingIndex].quantity += product.quantity;
  } else {
    cart.push(product);
  }

  localStorage.setItem(`cart-${guestId}`, JSON.stringify(cart));
};