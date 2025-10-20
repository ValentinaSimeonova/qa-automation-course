let testEnvironment = "staging";
let maxRetries = 3;

function runTest(testName) {
  let attempts = 0;
  let testResult = "FAIL";

  while (attempts < maxRetries) {
    attempts++;
    if (attempts === 1) {
      testResult = "PASS";
      break;
    }
  }
  console.log("Local attempts", attempts);
  return (
    testName +
    "@" +
    testEnvironment +
    "(attempts: " +
    attempts +
    ")" +
    testResult
  );
}
function configureRetries(newMaxRetries) {
  maxRetries = newMaxRetries;
  return maxRetries;
}
console.log("Before configureRetries, maxRetries:", maxRetries);
console.log("configureRetries:", configureRetries(1));
console.log("After configureRetries, maxRetries:", maxRetries);

console.log(runTest("login_test"));
console.log(runTest("checkout_test"));
