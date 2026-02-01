import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './AboutUs';
import './index.css';
import './App.css';

function App() {
  const [view, setView] = useState('landing'); // 'landing', 'products', 'cart', 'about'
  const cartItems = useSelector(state => state.cart);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      {view !== 'landing' && (
        <Header
          cartCount={totalItems}
          onShowProducts={() => setView('products')}
          onShowAbout={() => setView('about')}
          onShowCart={() => setView('cart')}
          onShowHome={() => setView('landing')}
        />
      )}

      {view === 'landing' && <LandingPage onStart={() => setView('products')} />}

      {view === 'products' && (
        <ProductList />
      )}

      {view === 'cart' && (
        <CartItem
          onContinueShopping={() => setView('products')}
        />
      )}

      {view === 'about' && <AboutUs />}
    </div>
  );
}

export default App;
