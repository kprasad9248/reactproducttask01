import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleCart = () => {
    setMessage("Added to Cart 🛒");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.description.substring(0, 80)}...</p>
      <h4>${product.price}</h4>

      <div className="card-buttons">
        <button onClick={() => navigate(`/product/${product.id}`)}>View</button>
        <button onClick={handleCart}>Add To Cart</button>
      </div>

      {message && <p className="cart-message">{message}</p>}
    </div>
  );
}

export default ProductCard;