import React, { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Snow from './Snow.jsx';

function Header({ music, cartCount }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" to="/">Christmas Shop</Link>
        <nav aria-label="Головна навігація">
          <NavLink to="/" end>Головна</NavLink>
          <NavLink to="/products">Каталог</NavLink>
          <NavLink to="/cart">Кошик ({cartCount})</NavLink>
        </nav>
        <span className="sr-only" role="status">Товарів у кошику: {cartCount}</span>
        <div className="shop-music" role="group" aria-label="Різдвяна музика">
          <span>{music.title}</span>
          <button type="button" onClick={music.onToggle}>
            {music.playing ? 'Вимкнути музику' : 'Увімкнути музику'}
          </button>
          <button type="button" onClick={music.onNext} aria-label="Наступна мелодія">Далі</button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/">Christmas Shop</Link>
        <span>Веселих свят!</span>
      </div>
    </footer>
  );
}

export default function Layout({ music, cartCount }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header music={music} cartCount={cartCount} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Snow />
    </>
  );
}
