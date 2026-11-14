import { useOutletContext } from "react-router";
import CartItem from "../components/Cards/CartItem";

export default function Cart() {
  const { cartItems } = useOutletContext();
  if (cartItems.length === 0)
    return <h1 data-testid="empty-state">Your cart is empty</h1>;
  const sum = cartItems.reduce(
    (accumelator, current) => accumelator + current.price * current.number,
    0,
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div style={{ fontSize: "24px", fontWeight: "bold" }}>
        Total Price: $
        <span data-testid="total-price">{Math.round(sum * 100) / 100}</span>
      </div>
      {cartItems.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
