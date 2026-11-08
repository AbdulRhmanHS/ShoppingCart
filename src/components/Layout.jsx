import Header from "./Header";
import Footer from "./Footer";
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

  return (
    <>
      <Header />
      <main style={{ minHeight: "100dvh" }}>
        <Outlet context={{ cartItems, setCartItems, updateItemNumber }} />
      </main>
      <Footer />
    </>
  );
}
