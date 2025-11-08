import { describe, it, expect } from "vitest";
import axios from "axios";

const BASE_URL = "https://fakestoreapi.com";

describe("Products", () => {
  it("GET /products returns 200 and array", async () => {
    const res = await axios.get(`${BASE_URL}/products`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
  });
});
