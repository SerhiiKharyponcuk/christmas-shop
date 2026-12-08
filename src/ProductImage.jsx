import React, { useState } from 'react';

export default function ProductImage({ product, eager = false }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="product-image">
      {imageError ? (
        <span className="no-photo">Фото недоступне</span>
      ) : (
        <img
          src={product.image}
          alt={product.title}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setImageError(true)}
        />
      )}
    </div>
  );
}
