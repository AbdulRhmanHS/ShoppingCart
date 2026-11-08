import { useOutletContext } from "react-router";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cartItems } = useOutletContext();
  if (cartItems.length === 0) return <h1>Your cart is empty</h1>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {cartItems.map((item) => (
        <CartItem
          key={item.id}
          imageURL={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
}
