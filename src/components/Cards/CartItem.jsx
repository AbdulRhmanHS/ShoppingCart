import { useOutletContext } from "react-router";
import styles from "./CartItem.module.css";
import { Minus, Plus, Trash } from "lucide-react";

export default function CartItem({ item }) {
  const { updateItemNumber, removeCartItem } = useOutletContext();
  const newPrice = (item.price * item.number).toFixed(2);

  return (
    <div data-testid="cart-item" className={styles.cartItemContainer}>
      <div className={styles.imageContainer}>
        <img src={item.image} alt={item.title} className={styles.image} />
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
            aria-label="decrease number"
            onClick={() => {
              const nextNumber = item.number > 1 ? item.number - 1 : 1;
              updateItemNumber(item.id, nextNumber);
            }}
          >
            <Minus size={14} />
          </button>
          <span data-testid="item-number">{item.number}</span>
          <button
            data-testid="increment"
            aria-label="increase number"
            onClick={() => {
              const nextNumber = item.number + 1;
              updateItemNumber(item.id, nextNumber);
            }}
          >
            <Plus size={14} />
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
        <button
          data-testid="remove"
          className={styles.deleteBtn}
          onClick={() => removeCartItem(item.id)}
        >
          <Trash size={18} />
          <span>Remove</span>
        </button>
      </div>
    </div>
  );
}
