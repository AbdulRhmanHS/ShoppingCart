import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router";
import { useState } from "react";

export default function Layout() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <>
      <Header />
      <main style={{ minHeight: "100dvh" }}>
        <Outlet context={{ cartItems, setCartItems }} />
      </main>
      <Footer />
    </>
  );
}
