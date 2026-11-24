import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import ProductCard from "../components/Cards/ProductCard";
import Button from "../components/Buttons/Button.jsx";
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

  if (loading)
    return (
      <div className={styles.loadingContainer}>
        <p data-testid="loading" className={styles.loading}>
          Loading...
        </p>
      </div>
    );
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
              <span>⌄</span>
            </div>
          </div>
          <div className={styles.headerClasses}>
            <Button
              type="tertiary"
              text="All"
              paddingInline="0.875rem"
              paddingBlock="0.5rem"
            />
            <Button
              type="tertiary"
              text="Electronics"
              paddingInline="0.875rem"
              paddingBlock="0.5rem"
            />
            <Button
              type="tertiary"
              text="Jewelry"
              paddingInline="0.875rem"
              paddingBlock="0.5rem"
            />
            <Button
              type="tertiary"
              text="Men's Clothing"
              paddingInline="0.875rem"
              paddingBlock="0.5rem"
            />
            <Button
              type="tertiary"
              text="Women's Clothing"
              paddingInline="0.875rem"
              paddingBlock="0.5rem"
            />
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
                  dataTestId="product-card"
                  productId={product.id}
                  imageURL={product.image}
                  title={product.title}
                  price={product.price}
                  category={product.category}
                  rate={product.rating.rate}
                  count={product.rating.count}
                  addToCart={() => addToCart(product)}
                />
              ),
          )}
        </div>
      </section>
    </>
  );
}
