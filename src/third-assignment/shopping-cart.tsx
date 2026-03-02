import { useState } from "react";
import laptopImage from "../assets/laptop.png";
import mobileImage from "../assets/mobile.png";
import headphoneImage from "../assets/headphone.png";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const productsData: Product[] = [
  {
    id: 1,
    name: "Laptop",
    price: 60000,
    image: laptopImage
  },
  {
    id: 2,
    name: "Phone",
    price: 25000,
    image: mobileImage
  },
  {
    id: 3,
    name: "Headphones",
    price: 3000,
    image: headphoneImage
  },
   {
    id: 4,
    name: "Laptop",
    price: 400,
    image: laptopImage
  },
  {
    id: 5,
    name: "Phone",
    price: 9000,
    image: mobileImage
  },
  {
    id: 6,
    name: "Headphones",
    price: 800,
    image: headphoneImage
  }
];

const ShoppingCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState<boolean>(false);

  const addToCart = (product: Product): void => {
    setShowCart(true);

    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id: number): void => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id: number): void => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice: number = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>🛒 Shopping Cart</h2>

      {/* Products Section */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {productsData.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              width: "180px",
              textAlign: "center",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", marginBottom: "10px" }}
            />
            <h4>{product.name}</h4>
            <p>₹{product.price}</p>
            <button
              style={{
                padding: "6px 10px",
                cursor: "pointer",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px"
              }}
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "fixed",
          top: 0,
          right: showCart ? 0 : "-400px",
          width: "380px",
          height: "100%",
          backgroundColor: "#f4f4f4",
          padding: "20px",
          transition: "right 0.3s ease",
          boxShadow: "-2px 0 5px rgba(0,0,0,0.2)",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <h3>🛍 Your Cart</h3>

        <div style={{ flex: 1, overflowY: "auto", marginBottom: "20px" }}>
          {cart.length === 0 && <p>Cart is empty</p>}

          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "15px",
                background: "white",
                padding: "10px",
                borderRadius: "6px",
                alignItems: "flex-start"
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "60px", height: "60px", flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, wordBreak: "break-word" }}>{item.name}</p>
                <p style={{ margin: "5px 0" }}>₹{item.price}</p>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <hr />
        <h4>Total: ₹{totalPrice}</h4>
      </div>
    </div>
  );
};

export default ShoppingCart;