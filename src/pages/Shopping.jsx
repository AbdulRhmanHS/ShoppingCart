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
      <section className={styles.outerContainer}>
        <div className={styles.innerHeaderContainer}>
          <div className={styles.headerAndSort}>
            <div className={styles.headerText}>
              <h2>Catalog</h2>
              <p>Showing all 20 fetched mock products</p>
            </div>
            <div className={styles.headerSelect}>
              <label for="sort-select">SORT BY</label>
              <select name="sort" id="sort-select">
                <option value="featured">Featured Collection</option>
                <option value="price-lth">Price: Low to High</option>
                <option value="price-htl">Price: High to Low</option>
                <option value="rating">Rating: Highest First</option>
              </select>
            </div>
          </div>
          <div className={styles.headerClasses}>
            <span>All</span>
            <span>Electronics</span>
            <span>Jewelry</span>
            <span>Men's Clothing</span>
            <span>Women's Clothing</span>
          </div>
        </div>
      </section>
      <section className={styles.outerContainer}>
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
                  category={product.category}
                  addToCart={() => addToCart(product)}
                />
              ),
          )}
        </div>
      </section>
    </>
  );
}
