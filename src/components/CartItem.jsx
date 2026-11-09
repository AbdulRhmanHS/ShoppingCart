import { useOutletContext } from "react-router";

export default function CartItem({ item }) {
  const { updateItemNumber, removeCartItem } = useOutletContext();
  const newPrice = Math.round(item.price * item.number * 100) / 100;

  return (
    <div style={{ marginTop: "16px" }}>
      <img
        src={item.image}
        alt={"palceholder text"}
        style={{ maxHeight: "128px", width: "auto" }}
      />
      <h3>{item.title}</h3>
      <p>${newPrice}</p>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button
          onClick={() => {
            const nextNumber = item.number > 1 ? item.number - 1 : 1;
            updateItemNumber(item.id, nextNumber);
          }}
        >
          -
        </button>
        {item.number}
        <button
          onClick={() => {
            const nextNumber = item.number + 1;
            updateItemNumber(item.id, nextNumber);
          }}
        >
          +
        </button>
      </div>
      <button onClick={() => removeCartItem(item.id)}>Remove</button>
    </div>
  );
}
