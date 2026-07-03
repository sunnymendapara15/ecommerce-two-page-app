import { useState } from "react";
import axios from "axios";
import { useCart } from "../contexts/CartContext";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const CheckoutPage = () => {
  const { items, total, clearCart, removeItem } = useCart();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!items.length) return;

    setStatus("pending");
    try {
      await axios.post(`${API_URL}/checkout`, {
        email,
        items: items.map(({ id, quantity }) => ({ product_id: id, quantity })),
      });
      setStatus("success");
      clearCart();
    } catch (error) {
      setStatus("error");
    }
  };

  if (!items.length) {
    return <p className="status">Your cart is empty. Add a product first.</p>;
  }

  return (
    <section className="checkout">
      <h1>Review &amp; Checkout</h1>
      <ul className="checkout__items">
        {items.map((item) => (
          <li key={item.id}>
            <div>
              <strong>{item.title}</strong>
              <p>Quantity: {item.quantity}</p>
            </div>
            <div className="checkout__item-actions">
              <span>${(item.price * item.quantity).toFixed(2)}</span>
              <button type="button" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <form className="checkout__form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          required
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
        <p className="checkout__total">Total: ${total.toFixed(2)}</p>
        <button type="submit">Place Order</button>
      </form>
      {status === "pending" && <p className="status">Submitting order…</p>}
      {status === "success" && (
        <p className="status success">Order placed! Check your inbox.</p>
      )}
      {status === "error" && (
        <p className="status error">Unable to submit order right now.</p>
      )}
    </section>
  );
};

export default CheckoutPage;
