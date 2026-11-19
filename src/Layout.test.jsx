import { afterEach, describe, expect, it, vi } from "vitest";
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useOutletContext } from "react-router";
import Shopping from "./pages/Shopping.jsx";
import Cart from "./pages/Cart.jsx";
import CartItem from "./components/Cards/CartItem.jsx";

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetAllMocks();
});

const exampleObj = {
  image: "https://www.example.com",
  title: "Generic",
  price: 24.23,
  category: "any",
  rating: {
    rate: 4.3,
    count: 283,
  },
  number: 1,
};

vi.mock("react-router", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useOutletContext: vi.fn(),
  };
});

describe("Layout", () => {
  describe("Shopping", () => {
    it("should render the loading", async () => {
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify([exampleObj])),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: [],
      });

      render(<Shopping />);
      const loading = screen.getByTestId("loading");

      expect(loading).toBeInTheDocument();
      await waitForElementToBeRemoved(() => screen.getByTestId("loading"));
    });

    it("should render an error when the network fails", async () => {
      vi.spyOn(window, "fetch").mockRejectedValue(new Error("Network error"));
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: [],
      });

      render(<Shopping />);
      const error = await screen.findByTestId("error");
      expect(error).toBeInTheDocument();
    });

    it("should render no more than 20 productCards in one page", async () => {
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify(Array(25).fill(exampleObj))),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: [],
      });

      render(<Shopping />);
      const productCards = screen.queryAllByTestId("product-card");
      expect(productCards.length).toBeLessThanOrEqual(20);
    });

    it("should call the setCartItems when the add to cart button is clicked", async () => {
      const mockSetCartItems = vi.fn();
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify([exampleObj])),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: [],
        setCartItems: mockSetCartItems,
      });
      const user = userEvent.setup();

      render(<Shopping />);
      const btn = await screen.findByTestId("add-to-cart-btn");
      await user.click(btn);

      expect(mockSetCartItems).toHaveBeenCalledTimes(1);
    });

    it("should not call the setCartItems when the item is already added to cartItems", async () => {
      const mockSetCartItems = vi.fn();
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify([exampleObj])),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: [exampleObj],
        setCartItems: mockSetCartItems,
      });
      const user = userEvent.setup();

      render(<Shopping />);
      const btn = await screen.findByTestId("add-to-cart-btn");
      await user.click(btn);

      expect(mockSetCartItems).toHaveBeenCalledTimes(0);
    });
  });

  describe("Cart", () => {
    it("should show a line indicating the cart is empty if the cartItems are empty", () => {
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: [],
      });
      render(<Cart />);

      const empty = screen.getByTestId("empty-state");
      expect(empty).toBeInTheDocument();
    });

    it("should show the right sum of all items", () => {
      const prices = [
        { price: 24, number: 1 },
        { price: 99.99, number: 3 },
        { price: 54.33, number: 2 },
      ];
      const calculatedSum = prices.reduce(
        (acc, current) => acc + current.price * current.number,
        0,
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: prices,
      });

      render(<Cart />);
      const priceElement = screen.getByTestId("total-price");
      expect(Number(priceElement.textContent)).toEqual(
        Math.round(calculatedSum * 100) / 100,
      );
    });

    describe("CartItem", () => {
      const mockUpdateFn = vi.fn();

      it("should call the updateItemNumber function when the increment button is clicked", async () => {
        vi.mocked(useOutletContext).mockReturnValue({
          updateItemNumber: mockUpdateFn,
        });

        const user = userEvent.setup();
        render(<CartItem item={exampleObj} />);
        const btn = screen.getByTestId("increment");

        await user.click(btn);

        expect(mockUpdateFn).toHaveBeenCalled();
      });

      it("should call the updateItemNumber function when the decrement button is clicked", async () => {
        vi.mocked(useOutletContext).mockReturnValue({
          updateItemNumber: mockUpdateFn,
        });

        const user = userEvent.setup();
        render(<CartItem item={exampleObj} />);
        const btn = screen.getByTestId("decrement");

        await user.click(btn);

        expect(mockUpdateFn).toHaveBeenCalled();
      });

      it("should update the total price of the item when the number is more than one", () => {
        const item = { price: 24.23, number: 3 };
        const calculatedSum = Math.round(item.price * item.number * 100) / 100;
        vi.mocked(useOutletContext).mockReturnValue({
          updateItemNumber: mockUpdateFn,
        });

        render(<CartItem item={item} />);
        const newPrice = screen.getByTestId("new-price");

        expect(newPrice).toBeInTheDocument();
        expect(Number(newPrice.textContent)).toEqual(calculatedSum);
      });

      it("should call the removeCartItem function when the remove button is clicked", async () => {
        const mockRemoveFn = vi.fn();
        vi.mocked(useOutletContext).mockReturnValue({
          removeCartItem: mockRemoveFn,
        });

        const user = userEvent.setup();
        render(<CartItem item={exampleObj} />);
        const btn = screen.getByTestId("remove");

        await user.click(btn);
        expect(mockRemoveFn).toHaveBeenCalled();
      });
    });
  });
});
