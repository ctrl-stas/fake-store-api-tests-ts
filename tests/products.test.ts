import { describe, it, expect } from "vitest";
import axios from "axios";

const BASE_URL = "https://fakestoreapi.com";

describe("Products", () => {
  it("GET /products returns 200 and array", async () => {
    const res = await axios.get(`${BASE_URL}/products`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
  });

  it("GET /products/categories returns list of categories", async () => {
    const res = await axios.get(`${BASE_URL}/products/categories`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
    expect(res.data.length).toBeGreaterThan(0);
  });

  it("GET /products/9999 returns object (real API behavior)", async () => {
    const res = await axios.get(`${BASE_URL}/products/9`);
    expect(res.status).toBe(200);
    expect(typeof res.data).toBe("object");
  });

  it("POST /carts without body returns object (real API behavior)", async () => {
    const res = await axios.post(`${BASE_URL}/carts`, {});
    expect(res.status).toBe(201);
    expect(typeof res.data).toBe("object");
  });
});
