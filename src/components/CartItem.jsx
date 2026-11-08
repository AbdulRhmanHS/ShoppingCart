import { useState } from "react";

export default function CartItem({ imageURL, title, price }) {
  const [number, setNumber] = useState(1);
  const newPrice = price * number;

  return (
    <div style={{ marginTop: "16px" }}>
      <img
        src={imageURL}
        alt={"palceholder text"}
        style={{ maxHeight: "128px", width: "auto" }}
      />
      <h3>{title}</h3>
      <p>${newPrice}</p>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button onClick={() => setNumber((n) => (n > 1 ? n - 1 : 1))}>-</button>
        {number}
        <button onClick={() => setNumber((n) => n + 1)}>+</button>
      </div>
    </div>
  );
}
