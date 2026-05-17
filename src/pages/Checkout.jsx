import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Checkout() {
  const { cart } = useContext(CartContext);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    address: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order placed successfully!');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div style={{ marginBottom: '20px' }}>
            <h3>Order Summary</h3>
            {cart.map((item, index) => (
              <div key={index} style={{ marginBottom: '10px' }}>
                {item.name} - ${item.price}
              </div>
            ))}
            <hr />
            <strong>Total: ${total}</strong>
          </div>
          
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              value={customerInfo.name}
              onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
            <input
              type="email"
              placeholder="Email"
              value={customerInfo.email}
              onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
            <input
              type="text"
              placeholder="Address"
              value={customerInfo.address}
              onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
              required
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
            <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}>
              Place Order
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default Checkout;