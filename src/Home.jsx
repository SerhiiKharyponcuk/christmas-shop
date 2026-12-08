import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';
import { products } from './products.js';

export default function Home({ onReplay }) {
  return (
    <>
      <section className="container intro">
        <h1>Новорічні подарунки</h1>
        <p>Іграшки, солодощі та декор до Нового року.</p>
        <div className="home-actions">
          <Link className="button" to="/products">Відкрити каталог</Link>
          {onReplay && <button type="button" className="replay-intro" onClick={onReplay}>Заставка зі звуком</button>}
        </div>
      </section>
      <section className="container featured">
        <h2>Ідеї для подарунків</h2>
        <div className="product-list">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
