import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';
import { products } from './products.js';

const categories = [...new Set(products.map((product) => product.category))].sort((a, b) => a.localeCompare(b, 'uk'));
const pageSize = 24;

export default function Products({ onAdd }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const search = query.trim().toLowerCase();
  const matchingProducts = products.filter((product) =>
    (!category || product.category === category) &&
    `${product.title} ${product.category} ${product.description}`.toLowerCase().includes(search),
  );
  const pageCount = Math.max(1, Math.ceil(matchingProducts.length / pageSize));
  const requestedPage = Number(searchParams.get('page'));
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? Math.min(requestedPage, pageCount)
    : 1;
  const visibleProducts = matchingProducts.slice((page - 1) * pageSize, page * pageSize);
  const catalogSearch = searchParams.toString();

  function updateSearch(key, value) {
    const params = new URLSearchParams(searchParams);
    params.delete('page');

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params, { replace: true });
  }

  function changePage(nextPage) {
    const params = new URLSearchParams(searchParams);

    if (nextPage === 1) {
      params.delete('page');
    } else {
      params.set('page', nextPage);
    }

    setSearchParams(params);
    window.scrollTo(0, 0);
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
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={onAdd} catalogSearch={catalogSearch} />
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
        {pageCount > 1 && (
          <nav className="pagination" aria-label="Сторінки каталогу">
            <button type="button" className="button button-outline" disabled={page === 1} onClick={() => changePage(page - 1)}>
              ← Назад
            </button>
            <span>Сторінка {page} з {pageCount}</span>
            <button type="button" className="button button-outline" disabled={page === pageCount} onClick={() => changePage(page + 1)}>
              Далі →
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
