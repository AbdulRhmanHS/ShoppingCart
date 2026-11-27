import { ShoppingBasket } from "lucide-react";
import Button from "../components/Buttons/Button.jsx";
import { useNavigate } from "react-router";
import styles from "./EmptyCart.module.css";

export default function EmptyCart() {
  const navigate = useNavigate();

  return (
    <div className={styles.outerContainer} data-testid="empty-state">
      <div className={styles.innerContainer}>
        <div className={styles.iconOuter}>
          <div className={styles.iconInner}>
            <ShoppingBasket size={46} />
          </div>
        </div>
        <div className={styles.text}>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
        </div>
        <Button
          type="main"
          text="Browse Shop"
          clickAction={() => {
            navigate("/shop");
          }}
        />
      </div>
    </div>
  );
}
