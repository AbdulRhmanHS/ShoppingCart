import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import App from "./App.jsx";

afterEach(() => {
  vi.restoreAllMocks();
  window.history.pushState({}, "", "/");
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

describe("App", () => {
  it("should add the cart item to cartItems when the add button is clicked", async () => {
    vi.spyOn(window, "fetch").mockResolvedValue(
      new Response(JSON.stringify([exampleObj])),
    );
    const user = userEvent.setup();
    render(<App />);
    const shopBtn = screen.getByTestId("to-shop");
    const cartBtn = screen.getByTestId("to-cart");

    await user.click(shopBtn);

    const addToCartBtn = await screen.findByTestId("add-to-cart-btn");
    await user.click(addToCartBtn);
    await user.click(cartBtn);

    const cartItem = screen.getByTestId("cart-item");
    expect(cartItem).toBeInTheDocument();

    const title = screen.getByTestId("item-title");
    expect(title.textContent).toBe(exampleObj.title);
  });

  it("should update the item number when the increment button is clicked", async () => {
    vi.spyOn(window, "fetch").mockResolvedValue(
      new Response(JSON.stringify([exampleObj])),
    );
    const user = userEvent.setup();
    render(<App />);

    const shopBtn = screen.getByTestId("to-shop");
    const cartBtn = screen.getByTestId("to-cart");

    await user.click(shopBtn);

    const addToCartBtn = await screen.findByTestId("add-to-cart-btn");
    await user.click(addToCartBtn);
    await user.click(cartBtn);

    const incrementBtn = screen.getByTestId("increment");
    await user.click(incrementBtn);

    const itemNumber = await screen.findByTestId("item-number");
    expect(Number(itemNumber.textContent)).toBe(2);
  });

  it("should update the item number when the decrement button is clicked", async () => {
    vi.spyOn(window, "fetch").mockResolvedValue(
      new Response(JSON.stringify([{ ...exampleObj, number: 2 }])),
    );
    const user = userEvent.setup();
    render(<App />);

    const shopBtn = screen.getByTestId("to-shop");
    const cartBtn = screen.getByTestId("to-cart");

    await user.click(shopBtn);

    const addToCartBtn = await screen.findByTestId("add-to-cart-btn");
    await user.click(addToCartBtn);
    await user.click(cartBtn);

    const decrementBtn = screen.getByTestId("decrement");
    await user.click(decrementBtn);

    const itemNumber = await screen.findByTestId("item-number");
    expect(Number(itemNumber.textContent)).toBe(1);
  });

  it("should not update the item number when the decrement button is clicked and the number is equal 1", async () => {
    vi.spyOn(window, "fetch").mockResolvedValue(
      new Response(JSON.stringify([{ ...exampleObj, number: 1 }])),
    );
    const user = userEvent.setup();
    render(<App />);

    const shopBtn = screen.getByTestId("to-shop");
    const cartBtn = screen.getByTestId("to-cart");

    await user.click(shopBtn);

    const addToCartBtn = await screen.findByTestId("add-to-cart-btn");
    await user.click(addToCartBtn);
    await user.click(cartBtn);

    const decrementBtn = screen.getByTestId("decrement");
    await user.click(decrementBtn);

    const itemNumber = await screen.findByTestId("item-number");
    expect(Number(itemNumber.textContent)).toBe(1);
  });

  it("should remove the cart item from cartItems when remove button is clicked", async () => {
    vi.spyOn(window, "fetch").mockResolvedValue(
      new Response(JSON.stringify([exampleObj])),
    );
    const user = userEvent.setup();
    render(<App />);
    const shopBtn = screen.getByTestId("to-shop");
    const cartBtn = screen.getByTestId("to-cart");

    await user.click(shopBtn);

    const addToCartBtn = await screen.findByTestId("add-to-cart-btn");
    await user.click(addToCartBtn);
    await user.click(cartBtn);

    const cartItem = screen.getByTestId("cart-item");
    expect(cartItem).toBeInTheDocument();

    const removeBtn = screen.getByTestId("remove");
    await user.click(removeBtn);

    expect(cartItem).not.toBeInTheDocument();
  });
});
