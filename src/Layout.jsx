import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import Snow from './Snow.jsx';

function Header({ music }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" to="/">Christmas Shop</Link>
        <nav aria-label="Головна навігація">
          <NavLink to="/" end>Головна</NavLink>
          <NavLink to="/products">Каталог</NavLink>
        </nav>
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

export default function Layout({ music }) {
  return (
    <>
      <Header music={music} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Snow />
    </>
  );
}
