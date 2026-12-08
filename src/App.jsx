import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from './Home.jsx';
import Products from './Products.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
      </Route>
    </Routes>
  );
}
