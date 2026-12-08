import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';
import { products } from './products.js';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const search = query.trim().toLowerCase();
  const matchingProducts = products.filter((product) =>
    `${product.title} ${product.category} ${product.description}`.toLowerCase().includes(search),
  );

  function updateSearch(value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set('q', value);
    } else {
      params.delete('q');
    }

    setSearchParams(params, { replace: true });
  }

  return (
    <>
      <section className="container catalog-heading">
        <h1>Каталог подарунків</h1>
        <label htmlFor="search">Пошук товарів</label>
        <input
          id="search"
          type="search"
          placeholder="Наприклад, чашка"
          value={query}
          onChange={(event) => updateSearch(event.target.value)}
        />
      </section>
      <section className="container catalog" aria-label="Товари">
        <h2 className="result-count">
          <span role="status">Знайдено товарів: {matchingProducts.length}</span>
        </h2>
        {matchingProducts.length ? (
          <div className="product-list">
            {matchingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>Товарів не знайдено</h2>
            <button type="button" className="button" onClick={() => updateSearch('')}>
              Очистити пошук
            </button>
          </div>
        )}
      </section>
    </>
  );
}
