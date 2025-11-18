import { test, expect } from "@playwright/test";

test("complete CRUD workflow", async ({ request }) => {
  console.log("\n=== CREATE ===");

  const payload = {
    title: "Complete CRUD workflow",
    body: "This post will be created for the CRUD integration task",
    userId: 1,
  };

  // POST just to demonstrate creation
  const createResponse = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: payload,
    }
  );

  console.log("Create status:", createResponse.status());
  expect(createResponse.status()).toBe(201);

  const createdPost = await createResponse.json();
  const fakePostId = createdPost.id; // typically 101
  console.log(` Created post (fake) ID: ${fakePostId}`);

  console.log("\n=== READ ===");

  let postIdToUse = fakePostId;

  let readResponse = await request.get(
    `https://jsonplaceholder.typicode.com/posts/${postIdToUse}`
  );

  if (readResponse.status() === 404) {
    console.log("⚠ Created post not stored, falling back to stable post /1");
    postIdToUse = 1;
    readResponse = await request.get(
      `https://jsonplaceholder.typicode.com/posts/${postIdToUse}`
    );
  }

  console.log("Read status:", readResponse.status());
  expect(readResponse.status()).toBe(200);

  const readPost = await readResponse.json();
  console.log("Read JSON:", readPost);
  expect(readPost).toHaveProperty("id");
  expect(readPost).toHaveProperty("title");
  console.log(`READ successful for post ID: ${postIdToUse}`);

  console.log("\n=== UPDATE ===");

  const updatedPayload = {
    ...readPost,
    title: "Updated Title - Integration Test",
    body: "This post has been updated",
  };

  const updateResponse = await request.put(
    `https://jsonplaceholder.typicode.com/posts/${postIdToUse}`,
    { data: updatedPayload }
  );

  console.log("Update status:", updateResponse.status());
  expect(updateResponse.status()).toBe(200);

  const updatedPost = await updateResponse.json();
  console.log("Update JSON:", updatedPost);
  expect(updatedPost.title).toBe("Updated Title - Integration Test");
  console.log(" UPDATE successful");

  console.log("\n=== DELETE ===");

  const deleteResponse = await request.delete(
    `https://jsonplaceholder.typicode.com/posts/${postIdToUse}`
  );

  console.log(" Delete status:", deleteResponse.status());
  expect(deleteResponse.status()).toBe(200);

  const deleteJson = await deleteResponse.json();
  console.log(" Delete JSON:", deleteJson);
  expect(deleteJson).toEqual({});
  console.log(" DELETE successful");

  console.log("\n Complete CRUD workflow successful!");
});
