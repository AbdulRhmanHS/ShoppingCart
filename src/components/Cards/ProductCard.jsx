import styles from "./ProductCard.module.css";
import Button from "../Buttons/Button.jsx";
import { Check, Plus, Star } from "lucide-react";
import { useOutletContext } from "react-router";

export default function ProductCard({
  dataTestId,
  productId,
  imageURL,
  title,
  price,
  category,
  rate,
  count,
  addToCart,
}) {
  const { cartItems } = useOutletContext();

  return (
    <div data-testid={dataTestId} className={styles.card}>
      <div className={styles.imageContainer}>
        <div className={styles.imageBg}>
          <img
            src={imageURL}
            alt={"palceholder text"}
            className={styles.upperImage}
          />
          <p data-testid="category" className={styles.category}>
            {category}
          </p>
        </div>
      </div>
      <div className={styles.lowerContent}>
        <div>
          <div className={styles.rating}>
            <Star fill="#705c30ff" size={12} />
            <span data-testid="rate">{rate}</span>
            <span>({count})</span>
          </div>
          <h3 className={styles.productTitle}>{title}</h3>
        </div>
        <div className={styles.priceAndButton}>
          <span className={styles.price}>
            <span>$</span>
            <span data-testid="price">{price}</span>
          </span>
          {cartItems.some((item) => item.id === productId) ? (
            <Button
              type="tertiary"
              dataTestId="in-cart-btn"
              text="In Cart"
              icon={Check}
              iconSize={16}
              fontSize="0.75rem"
              borderRadius="0.7rem"
              paddingInline="1rem"
              pointerEvents="none"
            />
          ) : (
            <Button
              type="main"
              dataTestId="add-to-cart-btn"
              text="Add to Cart"
              icon={Plus}
              iconSize={16}
              fontSize="0.75rem"
              borderRadius="0.7rem"
              paddingInline="1rem"
              clickAction={addToCart}
            />
          )}
        </div>
      </div>
    </div>
  );
}
