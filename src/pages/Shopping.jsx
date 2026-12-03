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
  const [selectedCat, setSelectedCat] = useState("all");
  const [sortOption, setSortOption] = useState("featured");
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

  if (loading) return <Loading />;
  if (error) return <NetworkError />;

  const categories = [...products]
    .map((prod) => prod.category)
    .filter((_, index, arr) => arr[index] !== arr[index + 1])
    .sort();

  const [compare, order] = sortOption.split("-");

  const displayedProducts = [...products].filter((prod) => {
    if (selectedCat === "all") return prod;
    return prod.category === selectedCat;
  });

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
    if (category === "all") return products;

    return products.filter((item) => item.category === category);
  }

  return (
    <div className={styles.outerContainer}>
      <div className={styles.innerContainer}>
        <div className={styles.organize}>
          <div className={styles.itemClasses}>
            <button
              className={
                selectedCat === "all" ? styles.selectedClass : undefined
              }
              aria-label="Show all categories"
              onClick={() => {
                setSelectedCat("all");
              }}
            >
              {`All (${productFilter("all").length})`}
            </button>
            {categories.map((cat, index) => (
              <button
                key={index}
                aria-label={`filter ${cat}`}
                data-testid="cat-btn"
                className={
                  selectedCat === cat ? styles.selectedClass : undefined
                }
                onClick={() => {
                  setSelectedCat(cat);
                }}
              >
                <spn data-testid="cat-btn-name">
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </spn>{" "}
                <span data-testid="cat-btn-num">
                  {productFilter(cat).length}
                </span>
              </button>
            ))}
          </div>

          <div className={styles.sortSelect}>
            <label htmlFor="sort-select">SORT BY</label>
            <div className={styles.selectContainer}>
              <select
                name="sort"
                id="sort-select"
                data-testid="sort-select"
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
              <ChevronDown size={18} />
            </div>
          </div>
        </div>

        <div data-testid="product-cards-container" className={styles.itemGrid}>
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
    </div>
  );
}
