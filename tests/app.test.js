const request = require("supertest");
const app = require("../src/app");

describe("AWS CI/CD Capstone application", () => {
    test("GET / returns the application page", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("Hello from AWS CI/CD!");
    });

    test("GET /health returns healthy status", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("healthy");
    });
});