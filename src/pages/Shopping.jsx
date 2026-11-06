import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Shopping() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => setProducts(json)),
      []);
  });

  return (
    <>
      <h1>Choose anything from our products</h1>
      <h2>Products</h2>
      <div>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            imageURL={product.image}
            title={product.title}
            description={product.description}
            price={product.price}
          />
        ))}
      </div>
    </>
  );
}
