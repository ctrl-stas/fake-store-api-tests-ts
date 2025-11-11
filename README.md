# fake-store-api-tests-ts

Small TypeScript API test automation sandbox for Fake Store API. Personal project: transition from mobile manual QA → JS/TS automation.

# 🧪 Fake Store API Tests (TypeScript + Vitest)

This project demonstrates how to write **API tests** in TypeScript using [Vitest](https://vitest.dev/) and [Axios](https://axios-http.com/).  
The tests are written against the public [Fake Store API](https://fakestoreapi.com/).

---

## 🧰 Stack

- **TypeScript**
- **Vitest** — test runner
- **Axios** — HTTP client
- **Node.js**

---

## 🧾 What’s Tested

| Scenario                  | Endpoint               | Expected Result                      |
| ------------------------- | ---------------------- | ------------------------------------ |
| ✅ Get all products       | `/products`            | Returns 200 and an array of products |
| ✅ Get product categories | `/products/categories` | Returns list of category names       |
| ✅ Get product by ID      | `/products/9`          | Returns 200 and valid product object |
| ✅ Create a cart          | `/carts`               | Returns 201 on successful creation   |

---

## ▶️ Run Tests

```bash
npm install
npm test
```

💡 Highlights

Demonstrates REST API testing with async/await and axios.

Uses simple positive and negative test cases.

Good example of how to start API testing with TypeScript.
