import { useOutletContext } from "react-router";
import styles from "./CartItem.module.css";

export default function CartItem({ item }) {
  const { updateItemNumber, removeCartItem } = useOutletContext();
  const newPrice = (item.price * item.number).toFixed(2);

  return (
    <div data-testid="cart-item" className={styles.cartItemContainer}>
      <div className={styles.imageContainer}>
        <img
          src={item.image}
          alt={"palceholder text"}
          className={styles.image}
        />
      </div>

      <div className={styles.itemDescription}>
        <div>
          <p className={styles.category}>{item.category}</p>
          <h3 data-testid="item-title" className={styles.itemName}>
            {item.title}
          </h3>
        </div>
        <div className={styles.numberChange}>
          <button
            data-testid="decrement"
            onClick={() => {
              const nextNumber = item.number > 1 ? item.number - 1 : 1;
              updateItemNumber(item.id, nextNumber);
            }}
          >
            –
          </button>
          <span data-testid="item-number">{item.number}</span>
          <button
            data-testid="increment"
            onClick={() => {
              const nextNumber = item.number + 1;
              updateItemNumber(item.id, nextNumber);
            }}
          >
            +
          </button>
        </div>
      </div>

      <div>
        <div className={styles.price}>
          <div className={styles.totalPrice}>
            <span>$</span>
            <p data-testid="new-price">{newPrice}</p>
          </div>
          <div className={styles.singlePrice}>
            <span>$</span>
            <div>{item.price} each</div>
          </div>
        </div>
        <button data-testid="remove" onClick={() => removeCartItem(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}
