import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router";
import { useState } from "react";

export default function Layout() {
  const [cartItems, setCartItems] = useState([]);

  const updateItemNumber = (id, newNumber) => {
    setCartItems((prevItems) =>
      prevItems.map((prevItem) =>
        prevItem.id === id ? { ...prevItem, number: newNumber } : prevItem,
      ),
    );
  };

  const removeCartItem = (id) => {
    setCartItems((prevItems) =>
      prevItems.filter((prevItem) => prevItem.id !== id),
    );
  };

  return (
    <>
      <Header cartItems={cartItems} />
      <main
        style={{
          minHeight: "calc(100dvh - var(--header-height) - 80px)", // 80px for Footer height
          marginTop: "var(--header-height)",
          backgroundColor: "rgb(var(--bg-surface) / 1)",
        }}
      >
        <Outlet
          context={{
            cartItems,
            setCartItems,
            updateItemNumber,
            removeCartItem,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
