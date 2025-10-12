function initializeTestData() {
  let testUsers = [];
  let testEnvironments = ["development", "staging", "production"];
  let browserTypes = ["Chrome", "Firefox", "Safari", "Edge"];
  console.log("Test Users Length: " + testUsers.length);
  console.log(`Test Environments Length: ${testEnvironments.length}`);
  console.log(`Browser Type Length: ${browserTypes.length}`);
  console.log("Test Users Array:", testUsers);
  console.log("Test Environment Array:", testEnvironments);
  console.log("Browser Types Array:", browserTypes);

  return [testUsers, testEnvironments, browserTypes];
}
//initializeTestData();

function displayTestDataInfo(testUsers, testEnvironments, browserTypes) {
  //const firstTestUser = testUsers[0];
  const firstEnvironment = testEnvironments[0];
  const firstBrowserType = browserTypes[0];
  const lastTestUser = testUsers.length - 1;
  const lastTestEnvironment = testEnvironments.length - 1;
  const lastBrowserType = browserTypes.length - 1;

  //console.log("First user", firstTestUser);
  console.log("First environment:", firstEnvironment);
  console.log("First browser:", firstBrowserType);
  console.log("Last user:", lastTestUser);
  console.log("Last environment:", lastTestEnvironment);
  console.log("Last borwser:", lastBrowserType);

  const totalCount =
    testUsers.length + testEnvironments.length + browserTypes.length;
  console.log("Total data elements", totalCount);
  return totalCount;
}

function addTestUsers(userArray, newUserEmail) {
  console.log("Current user count:", userArray.length);

  userArray.push(newUserEmail);
  console.log("New user count:", userArray.length);
  console.log("Updated user list:", userArray);

  return userArray.length;
}

const [testUsers, testEnvironments, browserTypes] = initializeTestData();
displayTestDataInfo(testUsers, testEnvironments, browserTypes);
addTestUsers(testUsers, "user1@example.com");
addTestUsers(testUsers, "user2@example.com");

function buildTestQueue() {
  let testQueue = [];
  testQueue.push("login_test");
  console.log("Added:", testQueue[0], "length:", testQueue.length);
  testQueue.push("logout_test");
  console.log("Added:", testQueue[1], "length:", testQueue.length);
  testQueue.push("registration_test");
  console.log("Added:", testQueue[2], "length:", testQueue.length);
  testQueue.push("password_reset");
  console.log("Added:", testQueue[3], "length:", testQueue.length);
  testQueue.push("profile_update");
  console.log("Added:", testQueue[4], "length:", testQueue.length);
  return testQueue;
}
buildTestQueue();

function processTestQueue(testQueue) {
  let processedCount = 0;
  while (testQueue.length > 0) {
    let currentTest = testQueue.pop();
    console.log(`Processing:${currentTest}`);
    console.log(`Remaining tests:${testQueue.length}`);
    processedCount++;
  }
  console.log("All tests passed queue is empty!");
  console.log("Total tests processed", processedCount);
  return processedCount;
}
let testQueue = [
  "login_test",
  "logout_test",
  "registration_test",
  "password_reset",
  "profile_update",
];
processTestQueue(testQueue);

function manageTestResults() {
  let passedTests = [];
  let failedTests = [];
  let skippedTests = [];
  passedTests.push("login_functionality");
  passedTests.push("user_registration");
  failedTests.push("payment_processing");
  skippedTests.push("email_notifications");
  console.log("PASSED TESTS:", passedTests.length);
  console.log("FAILED TESTS:", failedTests.length);
  console.log("SKIPPED TESTS:", skippedTests.length);
  return [passedTests, failedTests, skippedTests];
}
manageTestResults();

function rotateTestEnvironments(environmentsArray) {
  console.log("Before rotating:", environmentsArray);
  const firstElement = environmentsArray[0];
  const lastElement = environmentsArray.pop();
  environmentsArray.push(firstElement);
  environmentsArray[0] = lastElement;
  console.log("After rotation", environmentsArray);
  return environmentsArray;
}
rotateTestEnvironments(testEnvironments);

function validateTestDataIntegrity(testUsers, testEnvironments, browserTypes) {
  let validationIssues = [];
  if (testUsers.length === 0) {
    validationIssues.push("No test users defined");
    console.log("Validation: No test users defined");
  } else console.log("Validation: Test users:", testUsers);

  if (testEnvironments.length < 2) {
    validationIssues.push("Insufficient environments");
    console.log("Validation: Insufficient environments");
  } else {
    console.log("Validation: Environments:", testEnvironments);
  }
  if (browserTypes.length < 3) {
    validationIssues.push("Not enough browsers for testing");
    console.log("Validation: Not enough browsers for testing");
  } else {
    console.log("Validation: Browsers:", browserTypes);
  }
  return validationIssues;
}
validateTestDataIntegrity(testUsers, testEnvironments, browserTypes);

function generateTestreport(passedTests, failedTests, skippedTests) {
  const passedCount = passedTests.length;
  const failedCount = failedTests.length;
  const skippedCount = skippedTests.length;

  const totalTests = passedCount + failedCount + skippedCount;

  if (failedCount > 0) {
    console.log(`First failed test: ${failedTests[0]}`);
  } else {
    console.log("No failed tests!");
  }
  console.log(`--------------- TEST SUMMARY-----------------"
    Passed: ${passedCount} 
    Failed: ${failedCount}
    Skipped: ${skippedCount}
    Total: ${totalTests}`);

  return [totalTests, passedTests, failedTests, skippedTests];
}

const passedTests = ["Login test", "Signup test", "Dashboard load test"];
const failedTests = ["Payment process test", "Logout redirect test"];
const skippedTests = ["Profile update test"];

generateTestreport(passedTests, failedTests, skippedTests);
