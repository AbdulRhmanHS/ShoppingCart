import { House, ShoppingBag, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useState } from "react";
import styles from "./Header.module.css";

export default function Header({ cartItems }) {
  const { pathname } = useLocation();
  const [selected, setSelected] = useState(pathname);

  if (pathname !== selected) {
    setSelected(pathname);
  }

  return (
    <header className={styles.headerStyle}>
      <nav className={styles.navStyle}>
        <ul className={styles.ulStyle}>
          <li className={selected === "/" ? styles.selected : undefined}>
            <Link to="/" aria-label="Home page">
              <House />
            </Link>
          </li>
          <li className={selected === "/shop" ? styles.selected : undefined}>
            <Link to="/shop" data-testid="to-shop">
              <ShoppingCart />
            </Link>
          </li>
          <li
            className={`${styles.popupParent} ${selected === "/cart" ? styles.selected : ""}`}
          >
            <Link to="/cart" data-testid="to-cart">
              <ShoppingBag />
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
