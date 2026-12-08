import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';
import { products } from './products.js';

const categories = [...new Set(products.map((product) => product.category))].sort((a, b) => a.localeCompare(b, 'uk'));

export default function Products({ onAdd }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const search = query.trim().toLowerCase();
  const matchingProducts = products.filter((product) =>
    (!category || product.category === category) &&
    `${product.title} ${product.category} ${product.description}`.toLowerCase().includes(search),
  );

  function updateSearch(key, value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params, { replace: true });
  }

  return (
    <>
      <section className="container catalog-heading">
        <h1>Каталог подарунків</h1>
        <div className="catalog-filters">
          <div>
            <label htmlFor="search">Пошук товарів</label>
            <input
              id="search"
              type="search"
              placeholder="Наприклад, чашка"
              value={query}
              onChange={(event) => updateSearch('q', event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="category">Категорія</label>
            <select id="category" value={category} onChange={(event) => updateSearch('category', event.target.value)}>
              <option value="">Усі категорії</option>
              {categories.map((name) => <option key={name}>{name}</option>)}
            </select>
          </div>
        </div>
      </section>
      <section className="container catalog" aria-label="Товари">
        <h2 className="result-count">
          <span role="status">Знайдено товарів: {matchingProducts.length}</span>
        </h2>
        {matchingProducts.length ? (
          <div className="product-list">
            {matchingProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={onAdd} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>Товарів не знайдено</h2>
            <button type="button" className="button" onClick={() => setSearchParams({}, { replace: true })}>
              Скинути фільтри
            </button>
          </div>
        )}
      </section>
    </>
  );
}
