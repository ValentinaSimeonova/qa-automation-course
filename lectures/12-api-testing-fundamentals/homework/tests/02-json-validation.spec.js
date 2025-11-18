import { test, expect } from "@playwright/test";

test("post has require top-level fields", async ({ request }) => {
  console.log("Sending GET  /posts/1");
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );

  const post1 = await response.json();

  console.log("Parsed JSON:", post1);

  expect(post1).toHaveProperty("userId");
  expect(post1).toHaveProperty("id");
  expect(post1).toHaveProperty("title");
  expect(post1).toHaveProperty("body");

  console.log("Post1 has all required fields");
});

test("post field types are correct", async ({ request }) => {
  console.log("Sending GET  /posts/1");
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  const post1 = await response.json();
  console.log("Field tyes:", {
    userId: typeof post1.userId,
    id: typeof post1.id,
    title: typeof post1.title,
    body: typeof post1.body,
  });

  expect(typeof post1.userId).toBe("number");
  expect(typeof post1.id).toBe("number");
  expect(typeof post1.title).toBe("string");
  expect(typeof post1.body).toBe("string");
  console.log("Post1 types are correct");
});

test("post strings are non-empty", async ({ request }) => {
  console.log(" Checking string lengths for /posts/1");
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  const post1 = await response.json();
  console.log("String lengths:", {
    title: post1.title.length,
    body: post1.body.length,
  });

  expect(post1.title.length).toBeGreaterThan(0);
  expect(post1.body.length).toBeGreaterThan(0);
  console.log(" Post1 has no empty strings ");
});
