// src/App.jsx
import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css"; // Import CSS for grid layout

const App = () => {
  const products = [
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_4FMJDVQF8zbbKD3-iTeBb0EypQeI8d1QMg&s",
      name: "Classic Fixid Gear",
      price: "6,999",
      description: "Basta Bike mao nana"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOAL6f7UTatiuEXT1DI1hm_gJTiU8dJxPvZw&s",
      name: "Leader Fixed",
      price: "10,000",
      description: "Basta Bike mao nana"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAvYQnzhCfb2HGgPmcXa586tVWI9cO7Hc4Vg&s",
      name: "FabriCarb",
      price:"20,000",
      description: "Basta Bike mao nana"
    },
    {
      image: "https://imfixies.com/1694-medium_default/fixie-bike-colossi-low-pro-aluminum.jpg",
      name: "Colossi Fixie Bike",
      price: "18,999",
      description: "Basta Bike mao nana"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNH5U1QrXGD2LYvAKp4_idbTOUa3O6SE9EnA&s",
      name: "Jlab",
      price: "9,000",
      description: "Basta Bike mao nana"
    },
    {
      image: "https://ae01.alicdn.com/kf/Hfbfd313479e443ab99009d2609719613k.jpeg",
      name: "Gray",
      price: "15,000",
      description: "Basta Bike mao nana"
    }
  ];

  return (
    <div className="app-container">
      <h1 className="app-title">Bike ni Bibang For Sale</h1>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
