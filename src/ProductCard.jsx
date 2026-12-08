import React from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { formatPrice } from './products.js';

export default function ProductCard({ product, onAdd, catalogSearch }) {
  const productPath = `/products/${product.id}`;
  const linkState = catalogSearch ? { catalogSearch } : undefined;

  return (
    <article className="product">
      <Link className="product-image-link" to={productPath} state={linkState} aria-label={`Переглянути ${product.title}`}>
        <ProductImage product={product} />
      </Link>
      <div className="product-details">
        <h3><Link to={productPath} state={linkState}>{product.title}</Link></h3>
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
