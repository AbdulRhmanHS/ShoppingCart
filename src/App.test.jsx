import { afterEach, describe, expect, it, vi } from "vitest";
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import Shopping from "./pages/Shopping.jsx";
import { useOutletContext } from "react-router";

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetAllMocks();
});

const exampleObj = {
  image: "https://www.example.com",
  title: "Generic",
  price: 24,
  number: 1,
};

vi.mock("react-router", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useOutletContext: vi.fn(),
  };
});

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
});
