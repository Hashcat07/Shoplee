import { describe, it, expect } from "vitest";
import { vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Shop from "../src/Pages/Shop";

describe('Store tests',()=>{
    it('check store render',()=>{
        render(<Shop/>)
        expect(screen.getByText(/shop/i)).toBeInTheDocument()
    })
    it('check loading text',()=>{
        vi.spyOn(window,'fetch').mockReturnValue(new Promise(()=>{}))
        render(<Shop/>)

        expect(screen.getByText(/loading/i)).toBeInTheDocument()
    })
    it('check error',async ()=>{
         vi.spyOn(window,'fetch').mockRejectedValue(new Error("Test error"))
         render(<Shop/>)
         expect(await screen.findByText(/test error/i)).toBeInTheDocument()
         expect(window.fetch).toHaveBeenCalledTimes(1);
    })
    it('check store porduct',async ()=>{

        const product = [{
            id: 0,
            title: "string",
            price: 0.1,
            description: "string",
            category: "string",
            image: "http://example.com"
        }];

         vi.spyOn(window, 'fetch').mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(product)
        });
        render(<Shop/>)
        expect(await screen.findByText('0.1')).toBeInTheDocument();
        expect(window.fetch).toHaveBeenCalledTimes(1);
    })
})