import React, { useState } from 'react';

export default function ProductCard({ product }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="product-card">
      <div className="product-image">
        {imageError ? (
          <span className="no-photo">Фото недоступне</span>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}
      </div>
      <div className="product-details">
        <span className="category">{product.category}</span>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <strong className="price">{product.price.toLocaleString('uk-UA')} ₴</strong>
      </div>
    </article>
  );
}
