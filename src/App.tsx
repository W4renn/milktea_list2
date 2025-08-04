import React, { useState } from 'react';
import MilkteaList from './Components/MilkteaList';
import img1 from './assets/images/imga.jpg';
import img2 from './assets/images/imgb.jpg';
import img3 from './assets/images/imgc.jpg';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart((prevCart) => prevCart.filter((_, index) => index !== indexToRemove));
  };

  const handleCheckout = () => {
    alert(`Thank you for your purchase! Total: ₱${total.toFixed(2)}`);
    setCart([]);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Milktea Shop</h1>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: '40px', padding: '20px' }}>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <MilkteaList
            title="Matcha"
            imgURL={img1}
            description="Delicious Matcha flavor."
            price={95.00}
            rating="4.8"
            onAddToCart={() =>
              addToCart({ title: 'Matcha', price: 95.00 })
            }
          />

          <MilkteaList
            title="Strawberry"
            imgURL={img2}
            description="Sweet Strawberry flavor."
            price={110.00}
            rating="4.9"
            onAddToCart={() =>
              addToCart({ title: 'Strawberry', price: 110.00 })
            }
          />

          <MilkteaList
            title="Okinawa"
            imgURL={img3}
            description="Rich Okinawa taste."
            price={90.00}
            rating="5"
            onAddToCart={() =>
              addToCart({ title: 'Okinawa', price: 90.00 })
            }
          />
        </div>

        <div style={{
          minWidth: '250px',
          padding: '20px',
          border: '1px solid #ccc',
          borderRadius: '10px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)'
        }}>
          <h2>🛒 Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.title} - ₱{item.price.toFixed(2)}
                  <button
                    style={{ marginLeft: '10px', color: 'white', backgroundColor: 'red', border: 'none', borderRadius: '5px', padding: '2px 8px', cursor: 'pointer' }}
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <h3>Total: ₱{total.toFixed(2)}</h3>
          {cart.length > 0 && (
            <button onClick={handleCheckout}>Checkout</button>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
