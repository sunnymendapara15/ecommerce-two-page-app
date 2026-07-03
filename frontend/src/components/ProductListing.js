import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../contexts/CartContext";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API_URL}/products`);
        setProducts(response.data);
        setStatus("idle");
      } catch (error) {
        setStatus("error");
      }
    };

    fetchProducts();
  }, []);

  if (status === "loading") {
    return <p className="status">Loading catalog...</p>;
  }

  if (status === "error") {
    return <p className="status error">Unable to load products.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <article key={product.id} className="product-card">
          <div className="product-card__top">
            <img src={product.image} alt={product.title} />
            <div className="product-card__info">
              <h2>{product.title}</h2>
              <p>{product.description}</p>
            </div>
          </div>
          <div className="product-card__bottom">
            <span>${product.price.toFixed(2)}</span>
            <button type="button" onClick={() => addItem(product)}>
              Add to Cart
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ProductListing;
