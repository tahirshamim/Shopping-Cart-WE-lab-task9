import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Headphones",  price: 49,  emoji: "🎧" },
  { id: 2, name: "Keyboard",    price: 79,  emoji: "⌨️" },
  { id: 3, name: "Mouse",       price: 29,  emoji: "🖱️" },
  { id: 4, name: "Webcam",      price: 89,  emoji: "📷" },
  { id: 5, name: "USB Hub",     price: 35,  emoji: "🔌" },
  { id: 6, name: "Desk Lamp",   price: 25,  emoji: "💡" },
];

export default function ShoppingCart() {
  const [cart, setCart] = useState([]);

  // Add item or increase qty
  function addToCart(product) {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  // Increase qty
  function increase(id) {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ));
  }

  // Decrease qty — remove if qty reaches 0
  function decrease(id) {
    setCart(
      cart
        .map((item) => item.id === id ? { ...item, qty: item.qty - 1 } : item)
        .filter((item) => item.qty > 0)
    );
  }

  // Remove completely
  function remove(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", maxWidth: "560px", margin: "0 auto" }}>
      <h1>🛒 Shopping Cart</h1>

      {/* Product list */}
      <h2>Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "2rem" }}>
        {PRODUCTS.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{p.emoji} {p.name}<br /><small style={{ color: "#888" }}>${p.price}</small></span>
            <button onClick={() => addToCart(p)}>+ Add</button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <h2>Cart {totalItems > 0 && <span style={{ fontSize: "1rem", color: "#888" }}>({totalItems} items)</span>}</h2>

      {cart.length === 0 ? (
        <p style={{ color: "#aaa" }}>Your cart is empty.</p>
      ) : (
        <>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "1rem" }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={th}>Item</th>
                <th style={th}>Qty</th>
                <th style={th}>Subtotal</th>
                <th style={th}></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={td}>{item.emoji} {item.name}</td>
                  <td style={td}>
                    <button onClick={() => decrease(item.id)}>−</button>
                    <span style={{ margin: "0 0.5rem" }}>{item.qty}</span>
                    <button onClick={() => increase(item.id)}>+</button>
                  </td>
                  <td style={td}>${item.price * item.qty}</td>
                  <td style={td}>
                    <button onClick={() => remove(item.id)} style={{ color: "red" }}>✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total */}
          <div style={{ textAlign: "right", borderTop: "2px solid #ddd", paddingTop: "0.75rem" }}>
            <p style={{ margin: 0 }}>Items: {totalItems}</p>
            <p style={{ margin: 0, fontSize: "1.2rem", fontWeight: "bold" }}>Total: ${totalPrice}</p>
            <button
              onClick={() => { alert(`Order placed! Total: $${totalPrice}`); setCart([]); }}
              style={{ marginTop: "0.75rem", background: "green", color: "#fff", padding: "0.5rem 1.2rem" }}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const th = { padding: "0.5rem 0.75rem", textAlign: "left" };
const td = { padding: "0.5rem 0.75rem" };