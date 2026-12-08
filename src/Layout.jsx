import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import Snow from './Snow.jsx';

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" to="/">
          <span aria-hidden="true">❄</span>
          Christmas Shop
        </Link>
        <nav aria-label="Головна навігація">
          <NavLink to="/" end>Головна</NavLink>
          <NavLink to="/products">Каталог</NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link className="brand" to="/">
          <span aria-hidden="true">❄</span>
          Christmas Shop
        </Link>
        <span>Веселих свят!</span>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Snow />
    </>
  );
}
