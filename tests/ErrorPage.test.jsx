import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import ErrorPage from "../src/error/ErrorPage"
import { MemoryRouter } from "react-router"

describe("Error Page test",()=>{
    it('Page rendors correctly',()=>{
        render(
            <MemoryRouter>
                <ErrorPage/>
            </MemoryRouter>
        )

        expect(screen.getByText("Oops!")).toBeInTheDocument()
        expect(screen.getByRole("link",{name:"Back to Home"})).toBeInTheDocument()
    })
})