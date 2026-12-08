import React from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { formatPrice } from './products.js';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product">
      <ProductImage product={product} />
      <div className="product-details">
        <h3><Link to={`/products/${product.id}`}>{product.title}</Link></h3>
        <p className="category">{product.category}</p>
        <p>{product.description}</p>
      </div>
      <div className="product-actions">
        <strong className="price">{formatPrice(product.price)}</strong>
        <button
          type="button"
          className="button button-outline"
          onClick={() => onAdd(product.id)}
          aria-label={`Додати в кошик: ${product.title}`}
        >
          У кошик
        </button>
      </div>
    </article>
  );
}
