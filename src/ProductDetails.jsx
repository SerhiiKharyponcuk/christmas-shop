import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { formatPrice, products } from './products.js';

export default function ProductDetails({ onAdd }) {
  const { id } = useParams();
  const { state } = useLocation();
  const product = products.find((item) => item.id === id);
  const catalogPath = { pathname: '/products', search: state?.catalogSearch };

  if (!product) {
    return (
      <section className="container shop-page">
        <h1>Товар не знайдено</h1>
        <Link to={catalogPath}>Повернутися до каталогу</Link>
      </section>
    );
  }

  return (
    <section className="container shop-page">
      <Link to={catalogPath}>← До каталогу</Link>
      <div className="detail-grid">
        <ProductImage key={id} product={product} eager />
        <div className="detail-text">
          <p className="category">{product.category}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <ul className="specs">
            {product.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <strong className="price">{formatPrice(product.price)}</strong>
          <div className="detail-actions">
            <button type="button" className="button" onClick={() => onAdd(id)}>Додати в кошик</button>
            <a href={product.url} target="_blank" rel="noopener noreferrer">Купити в {product.shop} ↗</a>
          </div>
          <p className="fine-print">Актуальна ціна й наявність є на сайті продавця.</p>
        </div>
      </div>
    </section>
  );
}
