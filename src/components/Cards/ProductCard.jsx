import styles from "./ProductCard.module.css";

export default function ProductCard({ imageURL, title, price, addToCart }) {
  return (
    <div className={styles.card}>
      <img src={imageURL} alt={"palceholder text"} />
      <h3>{title}</h3>
      <span>${price}</span>
      <button data-testid="add-to-cart-btn" onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}
