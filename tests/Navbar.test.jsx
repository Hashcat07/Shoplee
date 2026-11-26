import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import Navbar from "../src/components/Navbar"

describe("Navbar tests", () => {

    it("renders navigation links", () => {
        render(
            <MemoryRouter>
                <Navbar cartItems={[]} />
            </MemoryRouter>
        )

        expect(screen.getByText("Home")).toBeInTheDocument()
        expect(screen.getByText("Shop")).toBeInTheDocument()
        expect(screen.getByText(/Cart/)).toBeInTheDocument()
    })

    it("displays zero when cart is empty", () => {
        render(
            <MemoryRouter>
                <Navbar cartItems={[]} />
            </MemoryRouter>
        )

        expect(screen.getByText("Cart (0)")).toBeInTheDocument()
    })

    it("displays total quantity of cart items", () => {
        const cartItems = [
            { id: 1, title: "Shirt", quantity: 2 },
            { id: 2, title: "Bag", quantity: 3 }
        ]

        render(
            <MemoryRouter>
                <Navbar cartItems={cartItems} />
            </MemoryRouter>
        )

        expect(screen.getByText("Cart (2)")).toBeInTheDocument()
    })
})