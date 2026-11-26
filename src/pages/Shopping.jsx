import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import ProductCard from "../components/Cards/ProductCard";
import Button from "../components/Buttons/Button.jsx";
import Loading from "../state-pages/Loading.jsx";
import NetworkError from "../state-pages/NetworkError.jsx";
import styles from "./Shopping.module.css";

export default function Shopping() {
  const { cartItems, setCartItems } = useOutletContext();
  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [selectedCat, setSelectedCat] = useState("all");
  const [sortOption, setSortOption] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => {
        setProducts(json);
        setDisplayedProducts(json);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loading />;
  if (error) return <NetworkError />;

  const [compare, order] = sortOption.split("-");

  const sortedProducts = [...displayedProducts].sort((a, b) => {
    if (a[compare]?.rate || b[compare]?.rate)
      return b[compare].rate - a[compare].rate;
    if (order === "lowToHigh") return a[compare] - b[compare];
    if (order === "highToLow") return b[compare] - a[compare];
  });

  function addToCart(product) {
    if (
      cartItems.length > 0 &&
      cartItems.some((item) => item.id === product.id)
    ) {
      return;
    }
    setCartItems((prev) => [...prev, { ...product, number: 1 }]);
  }

  function productFilter(category) {
    if (category === "all") {
      // setProducts(allProducts);
      return products;
    }

    return products.filter((item) => item.category === category);
  }

  function setProductFilter(category) {
    if (category === "all") {
      setDisplayedProducts(products);
      return;
    }

    setDisplayedProducts(products);
    setDisplayedProducts((prevProds) =>
      prevProds.filter((prod) => prod.category === category),
    );
  }

  return (
    <>
      <section className={styles.outerContainer}>
        <div className={styles.innerContainer}>
          <div className={styles.organize}>
            <div className={styles.itemClasses}>
              <Button
                type={selectedCat === "all" ? "main" : "tertiary"}
                text={`All (${productFilter("all").length})`}
                paddingInline="0.875rem"
                paddingBlock="0.5rem"
                clickAction={() => {
                  setProductFilter("all");
                  setSelectedCat("all");
                }}
              />
              <Button
                type={selectedCat === "electronics" ? "main" : "tertiary"}
                text={`Electronics ${productFilter("electronics").length}`}
                paddingInline="0.875rem"
                paddingBlock="0.5rem"
                clickAction={() => {
                  setProductFilter("electronics");
                  setSelectedCat("electronics");
                }}
              />
              <Button
                type={selectedCat === "jewelery" ? "main" : "tertiary"}
                text={`Jewelery ${productFilter("jewelery").length}`}
                paddingInline="0.875rem"
                paddingBlock="0.5rem"
                clickAction={() => {
                  setProductFilter("jewelery");
                  setSelectedCat("jewelery");
                }}
              />
              <Button
                type={selectedCat === "men's clothing" ? "main" : "tertiary"}
                text={`Men's Clothing ${productFilter("men's clothing").length}`}
                paddingInline="0.875rem"
                paddingBlock="0.5rem"
                clickAction={() => {
                  setProductFilter("men's clothing");
                  setSelectedCat("men's clothing");
                }}
              />
              <Button
                type={selectedCat === "women's clothing" ? "main" : "tertiary"}
                text={`Women's Clothing ${productFilter("women's clothing").length}`}
                paddingInline="0.875rem"
                paddingBlock="0.5rem"
                clickAction={() => {
                  setProductFilter("women's clothing");
                  setSelectedCat("women's clothing");
                }}
              />
            </div>

            <div className={styles.sortSelect}>
              <label for="sort-select">SORT BY</label>
              <select
                name="sort"
                id="sort-select"
                value={sortOption}
                onChange={(e) => {
                  setSortOption(e.target.value);
                }}
              >
                <option value="featured">Featured Collection</option>
                <option value="price-lowToHigh">Price: Low to High</option>
                <option value="price-highToLow">Price: High to Low</option>
                <option value="rating-highToLow">Rating: Highest First</option>
              </select>
              <span>⌄</span>
            </div>
          </div>

          <div
            data-testid="product-cards-container"
            className={styles.itemGrid}
          >
            {sortedProducts.map(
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
        </div>
      </section>
    </>
  );
}
