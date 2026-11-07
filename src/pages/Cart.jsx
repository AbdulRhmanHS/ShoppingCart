import { useOutletContext } from "react-router";
import ProductCard from "../components/ProductCard";

export default function Cart() {
  const { cartItems } = useOutletContext();
  if (cartItems.length === 0) return <h1>Your cart is empty</h1>;

  return (
    <div>
      {cartItems.map((item) => (
        <ProductCard
          key={item.id}
          imageURL={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
}
