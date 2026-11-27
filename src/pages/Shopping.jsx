import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";
import ProductCard from "../components/Cards/ProductCard";
import Loading from "../state-pages/Loading.jsx";
import NetworkError from "../state-pages/NetworkError.jsx";
import styles from "./Shopping.module.css";
import { ChevronDown } from "lucide-react";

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
              <button
                className={
                  selectedCat === "all" ? styles.selectedClass : undefined
                }
                onClick={() => {
                  setProductFilter("all");
                  setSelectedCat("all");
                }}
              >
                {`All (${productFilter("all").length})`}
              </button>
              <button
                className={
                  selectedCat === "electronics"
                    ? styles.selectedClass
                    : undefined
                }
                onClick={() => {
                  setProductFilter("electronics");
                  setSelectedCat("electronics");
                }}
              >
                {`Electronics ${productFilter("electronics").length}`}
              </button>
              <button
                className={
                  selectedCat === "jewelery" ? styles.selectedClass : undefined
                }
                onClick={() => {
                  setProductFilter("jewelery");
                  setSelectedCat("jewelery");
                }}
              >
                {`Jewelery ${productFilter("jewelery").length}`}
              </button>
              <button
                className={
                  selectedCat === "men's clothing"
                    ? styles.selectedClass
                    : undefined
                }
                onClick={() => {
                  setProductFilter("men's clothing");
                  setSelectedCat("men's clothing");
                }}
              >
                {`Men's Clothing ${productFilter("men's clothing").length}`}
              </button>
              <button
                className={
                  selectedCat === "women's clothing"
                    ? styles.selectedClass
                    : undefined
                }
                onClick={() => {
                  setProductFilter("women's clothing");
                  setSelectedCat("women's clothing");
                }}
              >
                {`Women's Clothing ${productFilter("women's clothing").length}`}
              </button>
            </div>

            <div className={styles.sortSelect}>
              <label htmlFor="sort-select">SORT BY</label>
              <div className={styles.selectContainer}>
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
                  <option value="rating-highToLow">
                    Rating: Highest First
                  </option>
                </select>
                <ChevronDown size={18} />
              </div>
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
