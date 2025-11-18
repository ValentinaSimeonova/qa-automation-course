import { test, expect } from "@playwright/test";

test("create post with POST", async ({ request }) => {
  console.log("\n=== CREATE POST TEST ===");

  const payload = {
    title: "My first API test",
    body: "Learning Playwright API testing!",
    userId: 1,
  };

  console.log("Sending POST request with payload:", payload);

  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: payload,
    }
  );

  console.log("Status:", response.status());
  expect(response.status()).toBe(201);

  const json = await response.json();
  console.log("Response JSON:", json);

  expect(json.title).toBe(payload.title);
  expect(json.body).toBe(payload.body);
  expect(json.userId).toBe(payload.userId);
  expect(json.id).toBeTruthy(); // assigned id

  console.log(" POST test passed ");
});

test("update post with PUT", async ({ request }) => {
  console.log("\n=== UPDATE POST TEST ===");

  const updatePayload = {
    title: "Updated title",
    body: "Updated body text",
    userId: 1,
  };

  console.log("Sending PUT request with payload:", updatePayload);

  const response = await request.put(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      data: updatePayload,
    }
  );

  console.log("Status:", response.status());
  expect(response.status()).toBe(200);

  const json = await response.json();
  console.log("Response JSON:", json);

  expect(json.title).toBe(updatePayload.title);
  expect(json.body).toBe(updatePayload.body);

  console.log(" PUT test passed ");
});

test("delete post with DELETE", async ({ request }) => {
  console.log("\n=== DELETE POST TEST ===");

  const response = await request.delete(
    "https://jsonplaceholder.typicode.com/posts/1"
  );

  console.log("Status:", response.status());
  expect(response.status()).toBe(200);

  const json = await response.json();
  console.log("Response JSON:", json);

  expect(json).toEqual({}); // JSONPlaceholder {}

  console.log(" DELETE test passed");
});
