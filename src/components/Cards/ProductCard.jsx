import styles from "./ProductCard.module.css";
import Button from "../Buttons/Button.jsx";

export default function ProductCard({
  dataTestId,
  imageURL,
  title,
  price,
  category,
  rate,
  count,
  addToCart,
}) {
  return (
    <div data-testid={dataTestId} className={styles.card}>
      <div className={styles.imageContainer}>
        <div className={styles.imageBg}>
          <img
            src={imageURL}
            alt={"palceholder text"}
            className={styles.upperImage}
          />
          <p className={styles.category}>{category}</p>
        </div>
      </div>
      <div className={styles.lowerContent}>
        <div>
          <div className={styles.rating}>
            <span>⭐ {rate}</span> (<span>{count}</span>)
          </div>
          <h3 className={styles.productTitle}>{title}</h3>
        </div>
        <div className={styles.priceAndButton}>
          <span className={styles.price}>${price}</span>
          <Button
            type="main"
            dataTestId="add-to-cart-btn"
            text="Add to Cart"
            fontSize="0.75rem"
            borderRadius="0.7rem"
            clickAction={addToCart}
          />
        </div>
      </div>
    </div>
  );
}
