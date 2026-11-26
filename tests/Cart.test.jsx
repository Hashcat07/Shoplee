import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route, Outlet } from "react-router";
import Cart from "../src/pages/Cart";

describe("Cart tests", () => {
  function renderCart(cartItems = []) {
    const removeItems = vi.fn();
    const increment = vi.fn();
    const decrement = vi.fn();

    render(
      <MemoryRouter>
        <Routes>
          <Route
            element={
              <Outlet
                context={{
                  cartItems,
                  removeItems,
                  increment,
                  decrement,
                }}
              />
            }
          >
            <Route path="/" element={<Cart />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    return { removeItems, increment, decrement };
  }

  it("displays empty cart message", () => {
    renderCart([]);

    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    expect(screen.getByText(/go to shop/i)).toBeInTheDocument();
  });

  it("displays cart items", () => {
    renderCart([
      {
        id: 1,
        title: "Test Shirt",
        price: 20,
        quantity: 2,
        image: "shirt.jpg",
      },
    ]);

    expect(screen.getByText("Test Shirt")).toBeInTheDocument();
    expect(screen.getAllByText(/40.00/).length).toBe(2);
  });

  it("calculates total price correctly", () => {
    renderCart([
      {
        id: 1,
        title: "Shirt",
        price: 20,
        quantity: 2,
        image: "shirt.jpg",
      },
      {
        id: 2,
        title: "Bag",
        price: 30,
        quantity: 1,
        image: "bag.jpg",
      },
    ]);

    expect(screen.getByText("Total: $70.00")).toBeInTheDocument();
  });

  it("calls increment when plus button is clicked", () => {
    const { increment } = renderCart([
      {
        id: 1,
        title: "Shirt",
        price: 20,
        quantity: 2,
        image: "shirt.jpg",
      },
    ]);

    fireEvent.click(screen.getByText("+"));

    expect(increment).toHaveBeenCalledWith(1);
  });

  it("calls decrement when minus button is clicked", () => {
    const { decrement } = renderCart([
      {
        id: 1,
        title: "Shirt",
        price: 20,
        quantity: 2,
        image: "shirt.jpg",
      },
    ]);

    fireEvent.click(screen.getByText("-"));

    expect(decrement).toHaveBeenCalledWith(1);
  });

  it("calls removeItems when remove button is clicked", () => {
    const { removeItems } = renderCart([
      {
        id: 1,
        title: "Shirt",
        price: 20,
        quantity: 2,
        image: "shirt.jpg",
      },
    ]);

    fireEvent.click(screen.getByText("Remove"));

    expect(removeItems).toHaveBeenCalledWith(1);
  });
});
