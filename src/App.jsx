import React from 'react';
import { ProductList } from './components/ProductInfo';
import './App.css';

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>My Online Outfits Shop</h1>
        <p>Welcome to my outfits shop</p>
      </header>
      
      <ProductList />
    </div>
  );
}