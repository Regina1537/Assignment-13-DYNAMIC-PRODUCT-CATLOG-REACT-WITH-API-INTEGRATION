import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.title}
        style={{ height: "250px", objectFit: "contain" }}
      />
      <div className="card-body">
        <h6 className="card-title">{product.title}</h6>
        <p className="text-success fw-bold">${product.price}</p>
        <p className="card-text text-truncate">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;