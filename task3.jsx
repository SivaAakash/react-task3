import React, { useState } from "react";

function App() {
  const [isGrid, setIsGrid] = useState(true);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 }
  ];

  const containerStyle = {
    display: "grid",
    gridTemplateColumns: isGrid ? "repeat(2, 1fr)" : "1fr",
    gap: "10px",
    marginTop: "20px"
  };

  const cardStyle = {
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "5px"
  };

  return (
    <div>
      <h2>Product List</h2>

      <button onClick={() => setIsGrid(!isGrid)}>
        Switch to {isGrid ? "List" : "Grid"} View
      </button>

      <div style={containerStyle}>
        {products.map((product) => (
          <div key={product.id} style={cardStyle}>
            <h4>{product.name}</h4>
            <p>Price: ₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;