import { Link, NavLink, Route, Routes } from "react-router-dom";
import CheckoutPage from "./components/CheckoutPage";
import ProductListing from "./components/ProductListing";
import { useCart } from "./contexts/CartContext";
import "./App.css";

function App() {
  const { total } = useCart();

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div>
          <h1>Sunny Store</h1>
          <p>Minimal two-page ecommerce demo</p>
        </div>
        <nav>
          <NavLink to="/" end>
            Catalog
          </NavLink>
          <NavLink to="/checkout">Checkout</NavLink>
          <Link to="/checkout" className="checkout-badge">
            Cart (${total.toFixed(2)})
          </Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ProductListing />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
