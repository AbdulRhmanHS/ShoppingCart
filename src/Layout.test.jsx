import { afterEach, describe, expect, it, vi } from "vitest";
import {
  render,
  screen,
  waitForElementToBeRemoved,
  within,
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

const testObjects = [
  {
    ...exampleObj,
    category: "catD",
    price: 12.12,
    rating: { rate: 2.5, count: 283 },
  },
  {
    ...exampleObj,
    category: "catA",
    price: 26.99,
    rating: { rate: 4.2, count: 283 },
  },
  {
    ...exampleObj,
    category: "catA",
    price: 109.9,
    rating: { rate: 3.1, count: 283 },
  },
  {
    ...exampleObj,
    category: "catA",
    price: 43.33,
    rating: { rate: 1.8, count: 283 },
  },
  {
    ...exampleObj,
    category: "catC",
    price: 291.2,
    rating: { rate: 4.8, count: 283 },
  },
  {
    ...exampleObj,
    category: "catB",
    price: 58.34,
    rating: { rate: 2.8, count: 283 },
  },
  {
    ...exampleObj,
    category: "catB",
    price: 11.11,
    rating: { rate: 4.1, count: 283 },
  },
];

vi.mock("react-router", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useOutletContext: vi.fn(),
    useNavigate: vi.fn(),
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

    it("should swap the add to cart button with an in cart button", async () => {
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify([exampleObj])),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: [exampleObj],
      });

      render(<Shopping />);
      const btn = await screen.findByTestId("in-cart-btn");

      expect(btn).toBeInTheDocument();
    });

    it("should display all the categories of the product list", async () => {
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify(testObjects)),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: testObjects,
      });

      render(<Shopping />);
      const catBtns = await screen.findAllByTestId("cat-btn");

      catBtns.forEach((catBtn) => expect(catBtn).toBeInTheDocument());
    });

    it("should display the number of items for each category button", async () => {
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify(testObjects)),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: testObjects,
      });

      render(<Shopping />);
      const catBtnNumbers = await screen.findAllByTestId("cat-btn-num");

      catBtnNumbers.forEach((number) => {
        expect(number).toBeInTheDocument();
      });
    });

    it("should show the products of a category the same as the clicked category button", async () => {
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify(testObjects)),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: testObjects,
      });
      const user = userEvent.setup();

      render(<Shopping />);
      const catBtns = await screen.findAllByTestId("cat-btn");

      for (const catBtn of catBtns) {
        await user.click(catBtn);
        const btnName = within(catBtn).getByTestId("cat-btn-name");
        const productCatList = screen.getAllByTestId("category");

        const isValid = productCatList.every(
          (item) =>
            item.textContent.toLowerCase() ===
            btnName.textContent.toLowerCase(),
        );

        expect(isValid).toBeTruthy();
      }
    });

    it("should reorder the list based on the sort option", async () => {
      vi.spyOn(window, "fetch").mockResolvedValue(
        new Response(JSON.stringify(testObjects)),
      );
      vi.mocked(useOutletContext).mockReturnValue({
        cartItems: testObjects,
      });
      const user = userEvent.setup();

      render(<Shopping />);
      const select = await screen.findByTestId("sort-select");

      await user.selectOptions(select, "price-lowToHigh");
      const isValid1 = screen.getAllByTestId("price").every((_, index, arr) => {
        if (index !== arr.length - 1) {
          return (
            Number(arr[index].textContent) < Number(arr[index + 1].textContent)
          );
        }
        return true;
      });
      expect(isValid1).toBeTruthy();

      await user.selectOptions(select, "price-highToLow");
      const isValid2 = screen.getAllByTestId("price").every((_, index, arr) => {
        if (index !== arr.length - 1) {
          return (
            Number(arr[index].textContent) > Number(arr[index + 1].textContent)
          );
        }
        return true;
      });
      expect(isValid2).toBeTruthy();

      await user.selectOptions(select, "rating-highToLow");
      const isValid3 = screen.getAllByTestId("rate").every((_, index, arr) => {
        if (index !== arr.length - 1) {
          return (
            Number(arr[index].textContent) > Number(arr[index + 1].textContent)
          );
        }
        return true;
      });

      expect(isValid3).toBeTruthy();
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
