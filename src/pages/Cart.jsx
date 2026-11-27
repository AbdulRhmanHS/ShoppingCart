import { useNavigate, useOutletContext } from "react-router";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import CartItem from "../components/Cards/CartItem";
import Button from "../components/Buttons/Button.jsx";
import EmptyCart from "../state-pages/EmptyCart.jsx";
import styles from "./Cart.module.css";

export default function Cart() {
  const { cartItems } = useOutletContext();
  const navigate = useNavigate();

  if (cartItems.length === 0) return <EmptyCart />;

  const sum = cartItems.reduce(
    (accumelator, current) => accumelator + current.price * current.number,
    0,
  );

  const itemSubTotal = sum.toFixed(2);
  const salesTax = ((itemSubTotal * 8.25) / 100).toFixed(2);
  const estimatedTotal = (Number(itemSubTotal) + Number(salesTax)).toFixed(2);

  return (
    <div className={styles.cartContainer}>
      <div className={styles.cart}>
        <div className={styles.cartHeader}>
          <h2>Shopping Bag </h2>
          <span>({cartItems.length > 0 && cartItems.length} items)</span>
        </div>
        <div className={styles.cartGrid}>
          <div className={styles.cartItems}>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className={styles.receipt}>
            <h2 className={styles.receiptHeader}>Order Summary</h2>
            <div className={styles.receiptEstimate}>
              <div>
                <span>Items Subtotal</span>
                <div className={styles.price}>
                  <span>$</span>
                  <span data-testid="total-price">{itemSubTotal}</span>
                </div>
              </div>
              <div>
                <span>Estimated Shipping</span>
                <span>FREE</span>
              </div>
              <div>
                <span>Estimated Sales Tax (8.25%)</span>
                <div>
                  <span>$</span>
                  <span>{salesTax}</span>
                </div>
              </div>
            </div>
            <div className={styles.receiptTotal}>
              <div>
                <p>Estimated Total</p>
                <p>Including all taxes & duties</p>
              </div>
              <span>${estimatedTotal}</span>
            </div>
            <div className={styles.receiptBtns}>
              <Button
                type="main"
                text="Proceed to Checkout"
                icon={LockKeyhole}
              />
              <button
                onClick={() => {
                  navigate("/shop");
                }}
              >
                <ArrowLeft size={18} />
                <span>Continue Shopping</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
