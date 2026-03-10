import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  const handleBuy = () => setMessage("Thank You for Buying ❤️");
  const handleCart = () => setMessage("Added to Cart 🛒");

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="details-container">
      
      <div className="product-main">
        
        <div className="product-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        
        <div className="product-info">
          <h1>{product.title}</h1>
          <p>{product.description}</p>

          <h2 className="price">
            ${product.price} <span className="discount">({product.discountPercentage}% off)</span>
          </h2>

          <p><b>Category:</b> {product.category}</p>
          <p><b>Brand:</b> {product.brand}</p>
          <p><b>Stock:</b> {product.stock}</p>

          <div className="buttons">
            <button className="buy-btn" onClick={handleBuy}>Buy</button>
            <button className="cart-btn" onClick={handleCart}>Add To Cart</button>
          </div>

          {message && <p className="message">{message}</p>}
        </div>
      </div>

      

      <div className="section">
        <h2 className="center">Other Details</h2>
        <p><b>SKU:</b> {product.sku}</p>
        <p><b>Weight:</b> {product.weight} g</p>
        <p><b>Warranty:</b> {product.warrantyInformation}</p>
        <p><b>Shipping:</b> {product.shippingInformation}</p>
        <p><b>Availability:</b> {product.availabilityStatus}</p>
        <p><b>Return Policy:</b> {product.returnPolicy}</p>
        <p><b>Minimum Order Quantity:</b> {product.minimumOrderQuantity}</p>

        <p><b>Meta:</b></p>
        <ul>
          <li>Created At: {product.meta?.createdAt}</li>
          <li>Updated At: {product.meta?.updatedAt}</li>
          <li>Barcode: {product.meta?.barcode}</li>
          <li>QR Code: <a href={product.meta?.qrCode} target="_blank" rel="noreferrer">View QR</a></li>
        </ul>
      </div>

      <div className="section">
        <h2 className="center">Reviews</h2>
        <div className="reviews-grid">
          {product.reviews.map((review,index)=>(
            <div className="review-card" key={index}>
              <p className="review-name">{review.reviewerName}</p>
              <p className="review-rating">Rating: {review.rating}</p>
              <p>{review.comment}</p>
              <p><i>{new Date(review.date).toLocaleDateString()}</i></p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;