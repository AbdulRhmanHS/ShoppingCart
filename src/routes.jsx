import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Shopping from "./pages/Shopping.jsx";
import Cart from "./pages/Cart.jsx";

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shopping /> },
      { path: "cart", element: <Cart /> },
    ],
  },
];

export default routes;
