import React, { useState } from 'react';

export default function ProductCard({ product }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="product">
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
        <h3>{product.title}</h3>
        <p className="category">{product.category}</p>
        <p>{product.description}</p>
      </div>
      <strong className="price">{product.price.toLocaleString('uk-UA')} ₴</strong>
    </article>
  );
}
