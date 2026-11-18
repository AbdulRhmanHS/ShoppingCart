import styles from "./Header.module.css";
import { Link } from "react-router";

export default function Header({ cartItems }) {
  return (
    <header className={styles.headerStyle}>
      <nav className={styles.navStyle}>
        <ul className={styles.ulStyle}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/shop" data-testid="to-shop">
              Shop
            </Link>
          </li>
          <li className={styles.popupParent}>
            <Link to="/cart" data-testid="to-cart">
              Cart
            </Link>
            {cartItems.length > 0 && (
              <div className={styles.popupStyle}>{cartItems.length}</div>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
