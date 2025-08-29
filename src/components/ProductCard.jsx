import React from "react";

export default function ProductCard({ product }) {
  const {
    title,
    brand,
    description,
    price,
    discountPercentage,
    thumbnail,
  } = product;

  const onViewDetails = () => {
    window.location.hash = `#/product/${product.id}`;
  };

  return (
    <div className="card">
      <img className="thumb" src={thumbnail} alt={title} loading="lazy" />

      <h2 className="title">{title}</h2>
      <div className="brand">{brand}</div>

      <p className="desc clamp-2">{description}</p>

      <div className="priceRow">
        <span className="price">${price.toFixed(2)}</span>
        {typeof discountPercentage === "number" && (
          <span className="discount">-{discountPercentage.toFixed(2)}%</span>
        )}
      </div>

      <button className="btn" onClick={onViewDetails}>
        View Details
      </button>
    </div>
  );
}
