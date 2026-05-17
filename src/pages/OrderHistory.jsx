import React, { useState } from 'react';

function OrderHistory() {
  const [orders] = useState([]);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div>
          {orders.map(order => (
            <div key={order.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
              <p>Order #{order.id}</p>
              <p>Date: {order.date}</p>
              <p>Total: ${order.total}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;