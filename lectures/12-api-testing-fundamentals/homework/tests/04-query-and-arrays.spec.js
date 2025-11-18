import { test, expect } from "@playwright/test";

test("filter posts by user Id", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts?userId=1"
  );
  console.log("Status:", response.status());
  expect(response.status()).toBe(200);
  const posts = await response.json();
  console.log(`Posts received ${posts.length}`);

  posts.forEach((post) => {
    console.log(`Checking post id=${post.id}, userId=${post.userId}`);
    expect(post.userId).toBe(1);
  });

  console.log(`All posts have userId = 1 `);
});

test("limit results", async ({ request }) => {
  console.log("Limit Results");

  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );

  console.log("Status:", response.status());
  expect(response.status()).toBe(200);

  const posts = await response.json();
  console.log("Posts received:", posts.length);

  expect(posts.length).toBe(5);
  console.log(`Limit = ${posts.length} correct`);
});

test("find a specific post in the collections", async ({ request }) => {
  console.log("Faind post");
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts"
  );
  console.log("Status:", response.status());
  expect(response.status()).toBe(200);

  const posts = await response.json();
  console.log("Total posts:", posts.length);

  const post = posts.find((p) => p.id === 1);
  console.log("Found post:", post);

  expect(post).toBeTruthy();
  expect(post).toHaveProperty("userId");
  expect(post).toHaveProperty("id");
  expect(post).toHaveProperty("title");
  expect(post).toHaveProperty("body");

  console.log(`Post with id = ${post.id} found`);
});

test("extract and check titles with map", async ({ request }) => {
  console.log("Extract and check titles");
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts"
  );
  console.log("Status:", response.status());
  expect(response.status()).toBe(200);
  const posts = await response.json();
  console.log("Total posts received:", posts.length);

  // Extract only titles
  const titles = posts.map((post) => post.title);

  console.log("Extracted titles count:", titles.length);
  expect(titles.length).toBe(100);

  // At least one title contains the word "sunt"
  const containsSunt = titles.some((title) => title.includes("sunt"));
  console.log("Contains a title with 'sunt'?", containsSunt);

  expect(containsSunt).toBeTruthy();

  console.log("Titles extracted and validated");
});
