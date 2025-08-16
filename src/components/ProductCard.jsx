// src/components/ProductCard.jsx
import React from "react";
import "./ProductCard.css";

const ProductCard = ({ image, name, price, description }) => {
  const handleBuy = () => {
    console.log(`You clicked Buy Now for: ${name}`);
  };

  return (
    <div className="product-card-row">
      <img src={image} alt={name} className="product-image-row" />
      <div className="product-info-row">
        <h2 className="product-name">{name}</h2>
        <p className="product-description">{description}</p>
        <p className="product-price">P{price}</p>
        <button className="buy-button" onClick={handleBuy}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
