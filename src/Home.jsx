import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';
import { products } from './products.js';
import giftsPhoto from './gifts.jpg';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Подарунки <em>під ялинку</em></h1>
            <p>Іграшки, солодощі й затишні дрібниці для тих, кого хочеться потішити на свята.</p>
            <Link className="button" to="/products">Переглянути каталог</Link>
          </div>
          <div className="hero-picture">
            <img src={giftsPhoto} alt="Подарункові коробки з червоними стрічками біля ялинки" />
          </div>
        </div>
      </section>
      <section className="container featured">
        <div className="section-heading">
          <h2>Ідеї для подарунків</h2>
          <Link className="catalog-link" to="/products">Усі товари</Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
