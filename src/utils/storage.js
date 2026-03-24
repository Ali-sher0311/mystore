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
      { id: 1, input: "Frocks" },
      { id: 2, input: "lawn" },
      { id: 3, input: "Hoodies" },
      { id: 4, input: "jackets" },
      { id: 5, input: "unsticthed" },
      { id: 6, input: "designed" },
      { id: 7, input: "bridal" },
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
        "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c25lYWtlcnN8ZW58MHx8MHx8fDA%3D"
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
        "https://images.unsplash.com/photo-1549206652-ad0355aadd11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGJhZ3BhY2t8ZW58MHx8MHx8fDA%3D"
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
        "https://plus.unsplash.com/premium_photo-1692809752607-bba1a344fdec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QXZpYXRvciUyMFN1bmdsYXNzZXN8ZW58MHx8MHx8fDA%3D"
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
        "https://images.unsplash.com/photo-1601544737793-0d21af535968?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U2lsdmVyJTIwTmVja2xhY2V8ZW58MHx8MHx8fDA%3D"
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
        "https://images.unsplash.com/photo-1674907683352-267e2ab6ba50?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
        "https://images.unsplash.com/photo-1745284504955-b72d183af1f7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFN0eWxpc2glMjBIYXR8ZW58MHx8MHx8fDA%3D"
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
        "https://plus.unsplash.com/premium_photo-1728075657978-30fee00e72a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8RWxlZ2FudCUyMFdhdGNofGVufDB8fDB8fHww"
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
        "https://images.unsplash.com/photo-1637868796504-32f45a96d5a0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fExlYXRoZXIlMjBCZWx0fGVufDB8fDB8fHww"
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
        "https://plus.unsplash.com/premium_photo-1750895096925-903f7ef8c1ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFNwb3J0JTIwU29ja3MlMjBQYWNrfGVufDB8fDB8fHww"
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