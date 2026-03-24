// utils/storage.js

// 🟢 Categories
export const getCatagories = () => {
  const data = localStorage.getItem("catagories");
  return data ? JSON.parse(data) : [];
};

export const saveCatagories = (data) => {
  localStorage.setItem("catagories", JSON.stringify(data));
};

// 🟢 Products
export const getProducts = () => {
  const data = localStorage.getItem("products");
  return data ? JSON.parse(data) : [];
};

export const saveProducts = (data) => {
  localStorage.setItem("products", JSON.stringify(data));
};

// 🟢 Guest Cart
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

  const existingIndex = cart.findIndex(
    (item) =>
      item.id === product.id &&
      item.selectedSize === product.selectedSize &&
      item.selectedColor === product.selectedColor
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += product.quantity;
  } else {
    cart.push(product);
  }

  localStorage.setItem(`cart-${guestId}`, JSON.stringify(cart));
};

// 🟢 Seed Categories
export const seedCategories = () => {
  const existing = getCatagories();
  if (existing.length === 0) {
    const categories = [
      { id: 1, input: "Clothing" },
      { id: 2, input: "Shoes" },
      { id: 3, input: "Accessories" },
      { id: 4, input: "Bags" },
      { id: 5, input: "Watches" },
      { id: 6, input: "Hats" },
      { id: 7, input: "Jewelry" },
      { id: 8, input: "Sunglasses" }
    ];
    saveCatagories(categories);
    console.log("Categories seeded");
  }
};

// 🟢 Seed Products (Overwrite every time)
export const seedProducts = () => {
  const products = [
    {
      id: 1,
      title: "Premium Hoodie",
      price: 3000,
      discount: 20,
      catagory: "Clothing",
      description: "High quality hoodie for winter season",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
        "https://images.unsplash.com/photo-1520975922284-9c1b5e2a6c6f"
      ],
      variants: [
        { size: "M", color: "black", stock: 10 },
        { size: "L", color: "black", stock: 5 },
        { size: "M", color: "red", stock: 7 }
      ]
    },
    {
      id: 2,
      title: "Stylish Sneakers",
      price: 5000,
      discount: 10,
      catagory: "Shoes",
      description: "Comfortable and trendy sneakers",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1528701800489-20be3c6d5b03"
      ],
      variants: [
        { size: "42", color: "white", stock: 8 },
        { size: "43", color: "black", stock: 6 }
      ]
    },
    {
      id: 3,
      title: "Leather Backpack",
      price: 7000,
      discount: 15,
      catagory: "Bags",
      description: "Durable and stylish leather backpack",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1592503259480-6b8a4c1e163e"
      ],
      variants: [
        { size: "One Size", color: "brown", stock: 12 },
        { size: "One Size", color: "black", stock: 5 }
      ]
    },
    {
      id: 4,
      title: "Aviator Sunglasses",
      price: 2500,
      discount: 5,
      catagory: "Sunglasses",
      description: "Classic aviator style sunglasses",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
      ],
      variants: [
        { size: "One Size", color: "black", stock: 20 },
        { size: "One Size", color: "gold", stock: 10 }
      ]
    },
    {
      id: 5,
      title: "Silver Necklace",
      price: 4000,
      discount: 0,
      catagory: "Jewelry",
      description: "Elegant silver necklace for every occasion",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1591641922260-3f7b5c5c7b0e"
      ],
      variants: [
        { size: "One Size", color: "silver", stock: 15 }
      ]
    },
    {
      id: 6,
      title: "Casual T-Shirt",
      price: 1200,
      discount: 10,
      catagory: "Clothing",
      description: "Soft cotton casual t-shirt",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1583267740963-29f1527b5b3b"
      ],
      variants: [
        { size: "S", color: "white", stock: 12 },
        { size: "M", color: "white", stock: 8 },
        { size: "L", color: "blue", stock: 5 }
      ]
    },
    {
      id: 7,
      title: "Stylish Hat",
      price: 900,
      discount: 0,
      catagory: "Hats",
      description: "Trendy hat to complete your outfit",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1593032465170-b8b1cce4b3f3"
      ],
      variants: [
        { size: "M", color: "black", stock: 10 },
        { size: "L", color: "blue", stock: 6 }
      ]
    },
    {
      id: 8,
      title: "Elegant Watch",
      price: 12000,
      discount: 25,
      catagory: "Watches",
      description: "Luxury watch for special occasions",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1519741495485-df29b2b89a4e"
      ],
      variants: [
        { size: "One Size", color: "black", stock: 5 },
        { size: "One Size", color: "silver", stock: 3 }
      ]
    },
    {
      id: 9,
      title: "Leather Belt",
      price: 1500,
      discount: 0,
      catagory: "Accessories",
      description: "Durable leather belt for daily wear",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1573821663917-2d122a414ae8"
      ],
      variants: [
        { size: "M", color: "black", stock: 20 },
        { size: "L", color: "brown", stock: 15 }
      ]
    },
    {
      id: 10,
      title: "Sport Socks Pack",
      price: 500,
      discount: 0,
      catagory: "Clothing",
      description: "Comfortable socks pack for sports and daily wear",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1583337130417-2b3a1255f849"
      ],
      variants: [
        { size: "M", color: "white", stock: 30 },
        { size: "L", color: "black", stock: 25 }
      ]
    }
  ];

  saveProducts(products); // overwrite every time
  console.log("Products seeded (overwrite enabled)");
};