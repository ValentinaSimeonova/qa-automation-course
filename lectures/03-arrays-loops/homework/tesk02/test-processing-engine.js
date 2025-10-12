function processAllTestUsers(testUsers) {
  for (let i = 0; i < testUsers.length; i++) {
    console.log(`Processing user ${i + 1}: ${testUsers[i]}`);
  }
  console.log(`Total users processed: ${testUsers.length}`);
  return testUsers.length;
}
const testUsers = [
  "user1@example",
  "user2@example",
  "user3@example",
  "user4@example",
];
processAllTestUsers(testUsers);

function validateAllEmails(emailArray) {
  const validEmails = [];
  const invalidEmails = [];

  for (let i = 0; i < emailArray.length; i++) {
    const email = emailArray[i];
    if (email.includes("@")) {
      validEmails.push(email);
      console.log(`Email ${i + 1}: ${email} - VALID`);
    } else {
      invalidEmails.push(email);
      console.log(`Email ${i + 1}: ${email}- INVALID`);
    }
  }
  console.log(`n/--------
    Valid emails: ${validEmails.length},
    Invalid emails: ${invalidEmails.length}`);
  return [validEmails, invalidEmails];
}
const emailArray = [
  "user1example",
  "user2@example",
  "user3@example",
  "user4example",
];
validateAllEmails(emailArray);

function calculateResponceTimes(responceTimesArray) {
  let totalTime = 0;
  let slowerTime = 0;
  for (let i = 0; i < responceTimesArray.length; i++) {
    const currentTime = responceTimesArray[i];
    totalTime += currentTime;

    if (currentTime > slowerTime) {
      slowerTime = currentTime;
    }
    console.log(`Responce ${i + 1}: ${currentTime}ms`);
  }
  const averageTime = totalTime / responceTimesArray.length;

  console.log(`Total Time: ${totalTime}ms`);
  console.log(`Average Time: ${averageTime.toFixed(2)}ms`);
  console.log(`Slower Time: ${slowerTime}ms`);

  return [totalTime, averageTime, slowerTime];
}
const responseTimesArray = [120, 340, 220, 180];
calculateResponceTimes(responseTimesArray);

function simulateTestExecution(testCases) {
  const executionResults = [];

  for (let i = 0; i < testCases.length; i++) {
    const testName = testCases[i];

    const status = i % 3 === 0 ? "FAIL" : "PASS";

    const result = `${testName}:${status}`;
    executionResults.push(result);

    console.log(`Executed: ${testName} - ${status}`);
  }

  let passedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < executionResults.length; i++) {
    executionResults[i].includes(":PASS") ? passedCount++ : failedCount++;
  }

  console.log(`Total Passed: ${passedCount}`);
  console.log(`Total Failed: ${failedCount}`);

  return executionResults;
}
const testCases = [
  "Login Test",
  "Signup Test",
  "Logout Test",
  "Profile Update",
  "Search Feature",
  "Cart Checkout",
];
simulateTestExecution(testCases);
