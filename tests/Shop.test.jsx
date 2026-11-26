import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route, Outlet } from "react-router";
import Shop from "../src/Pages/Shop";

describe("Store tests", () => {
  const addItems = vi.fn();

  function renderShop() {
    return render(
      <MemoryRouter>
        <Routes>
          <Route element={<Outlet context={{ addItems }} />}>
            <Route path="/" element={<Shop />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
  }

  beforeEach(() => {
    vi.restoreAllMocks();
    addItems.mockClear();
  });

  it("check store render", () => {
    renderShop();

    expect(screen.getByText(/shop/i)).toBeInTheDocument();
  });

  it("check loading text", () => {
    vi.spyOn(window, "fetch").mockReturnValue(new Promise(() => {}));

    renderShop();

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("check error", async () => {
    vi.spyOn(window, "fetch").mockRejectedValue(new Error("Test error"));

    renderShop();

    expect(await screen.findByText(/test error/i)).toBeInTheDocument();
    expect(window.fetch).toHaveBeenCalledTimes(1);
  });

  it("check store product", async () => {
    const product = [
      {
        id: 1,
        title: "Test Product",
        price: 0.1,
        description: "string",
        category: "string",
        image: "http://example.com/image.jpg",
      },
    ];

    vi.spyOn(window, "fetch").mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(product),
    });

    renderShop();

    expect(await screen.findByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("$0.1")).toBeInTheDocument();
  });

  it("check add to cart using outlet context", async () => {
    const product = [
      {
        id: 1,
        title: "Test Product",
        price: 10,
        description: "string",
        category: "string",
        image: "http://example.com/image.jpg",
      },
    ];

    vi.spyOn(window, "fetch").mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(product),
    });

    renderShop();

    await screen.findByText("Test Product");

    fireEvent.click(screen.getByText("Add to Cart"));

    expect(addItems).toHaveBeenCalledTimes(1);
    expect(addItems).toHaveBeenCalledWith(product[0], 1);
  });
});
