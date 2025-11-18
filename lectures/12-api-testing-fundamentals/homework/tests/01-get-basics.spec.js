import { test, expect } from "@playwright/test";

test("fetch a single post - basics", async ({ request }) => {
  console.log("Sending GET request for single post -> ");

  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  console.log("<- Response received");
  console.log("Status code:", response.status());

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy(); // ok() returns true for 200-299

  const post = await response.json();
  console.log("Parsed JSON response");
  console.log(post); // Shows all post objects

  expect(post.id).toBe(1);
  expect(post).toHaveProperty("userId");
  expect(post).toHaveProperty("title");
  expect(post).toHaveProperty("body");
});

test("fetch all posts - basics", async ({ request }) => {
  console.log("Sending GET request for all posts");

  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts"
  );
  console.log("Responce received");
  console.log("Status code:", response.status());

  expect(response.status()).toBe(200);

  const posts = await response.json();

  console.log(`Received ${posts.length} posts`);
  console.log(posts.slice(0, 3)); // logs firs 3
  expect(Array.isArray(posts)).toBeTruthy();
  expect(posts.length).toBeGreaterThan(0);
  console.log(posts.length);
  console.log("Total posts:", posts.length);
});
