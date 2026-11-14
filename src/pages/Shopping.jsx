import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import ProductCard from "../components/Cards/ProductCard";
import styles from "./Shopping.module.css";

export default function Shopping() {
  const { cartItems, setCartItems } = useOutletContext();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => {
        setProducts(json);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p data-testid="loading">Loading...</p>;
  if (error) return <p data-testid="error">Network error was encounterd</p>;

  function addToCart(product) {
    if (
      cartItems.length > 0 &&
      cartItems.some((item) => item.id === product.id)
    ) {
      return;
    }
    setCartItems((prev) => [...prev, { ...product, number: 1 }]);
  }

  return (
    <>
      <h1>Choose anything from our products</h1>
      <h2>Products</h2>
      <div data-testid="product-cards-container" className={styles.itemGrid}>
        {products.map(
          (product, index) =>
            index <= 20 && (
              <ProductCard
                key={product.id}
                data-testid="product-card"
                imageURL={product.image}
                title={product.title}
                price={product.price}
                addToCart={() => addToCart(product)}
              />
            ),
        )}
      </div>
    </>
  );
}
