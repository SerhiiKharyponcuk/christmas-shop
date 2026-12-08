import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';
import { products } from './products.js';

export default function Home({ onAdd }) {
  return (
    <>
      <section className="container intro">
        <h1>Новорічні подарунки</h1>
        <p>Іграшки, солодощі та декор до Нового року.</p>
        <Link className="button" to="/products">Відкрити каталог</Link>
      </section>
      <section className="container featured">
        <h2>Ідеї для подарунків</h2>
        <div className="product-list">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      </section>
    </>
  );
}
