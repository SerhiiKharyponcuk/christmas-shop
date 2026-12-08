import React from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { formatPrice, products } from './products.js';

export default function Cart({ cart, onChangeQuantity }) {
  const items = products.filter(({ id }) => cart[id]);
  const total = items.reduce((sum, product) => sum + product.price * cart[product.id], 0);

  return (
    <section className="container shop-page">
      <h1>Кошик</h1>
      {items.length ? (
        <>
          <ul className="cart-list">
            {items.map((product) => {
              const { id, title } = product;
              const quantity = cart[id];

              return (
                <li key={id} className="product">
                  <Link className="product-image-link" to={`/products/${id}`} aria-label={`Переглянути ${title}`}>
                    <ProductImage product={product} />
                  </Link>
                  <div className="product-details">
                    <h2><Link to={`/products/${id}`}>{title}</Link></h2>
                    <p className="category">{formatPrice(product.price)} за одиницю</p>
                    <a href={product.url} target="_blank" rel="noopener noreferrer">{product.shop} ↗</a>
                  </div>
                  <div className="product-actions">
                    <strong className="price">{formatPrice(product.price * quantity)}</strong>
                    <div className="quantity">
                      <button type="button" aria-label={`Зменшити кількість: ${title}`} disabled={quantity === 1} onClick={() => onChangeQuantity(id, -1)}>−</button>
                      <span>{quantity}</span>
                      <button type="button" aria-label={`Збільшити кількість: ${title}`} onClick={() => onChangeQuantity(id, 1)}>+</button>
                    </div>
                    <button className="remove" type="button" aria-label={`Прибрати з кошика: ${title}`} onClick={() => onChangeQuantity(id, -quantity)}>Прибрати</button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="cart-total">
            <p>Орієнтовна сума <strong className="price">{formatPrice(total)}</strong></p>
            <p className="fine-print">Кожен товар можна замовити на сайті його продавця.</p>
          </div>
        </>
      ) : (
        <p>Тут будуть товари, які ти додаси з каталогу.</p>
      )}
      <Link className="button" to="/products">До каталогу</Link>
    </section>
  );
}
