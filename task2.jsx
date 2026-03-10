import React from "react";

function App() {
  const products = []; // empty array

  return (
    <div>
      <h2>Product List</h2>

      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - ₹{product.price}
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}

export default App;