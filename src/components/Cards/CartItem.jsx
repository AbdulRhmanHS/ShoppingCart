import { useOutletContext } from "react-router";

export default function CartItem({ item }) {
  const { updateItemNumber, removeCartItem } = useOutletContext();
  const newPrice = Math.round(item.price * item.number * 100) / 100;

  return (
    <div data-testid="cart-item" style={{ marginTop: "16px" }}>
      <img
        src={item.image}
        alt={"palceholder text"}
        style={{ maxHeight: "128px", width: "auto" }}
      />
      <h3 data-testid="item-title">{item.title}</h3>
      <span>$</span>
      <p data-testid="new-price">{newPrice}</p>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button
          data-testid="decrement"
          onClick={() => {
            const nextNumber = item.number > 1 ? item.number - 1 : 1;
            updateItemNumber(item.id, nextNumber);
          }}
        >
          -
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
      <button data-testid="remove" onClick={() => removeCartItem(item.id)}>
        Remove
      </button>
    </div>
  );
}
