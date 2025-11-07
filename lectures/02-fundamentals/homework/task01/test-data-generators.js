export function generateTestUserName(basePrefix) {
  const timestamp = Date.now();
  const username = basePrefix + "_" + timestamp;
  console.log(username);
  return username;
}

export function buildTestURL(environment, endpoint, userId) {
  const url = `https://${environment}.testsite.com/${endpoint}?user=${userId}`;
  console.log(url);
  return url;
}

export function createTestMessage(testName, status, duration) {
  const message = `Test: ${testName} | Status: ${status} | Duration: ${duration}ms`;
  console.log(message);
  return message;
}

export function calculateResponseTime(startTime, endTime) {
  const duration = endTime - startTime;
  console.log("Response time: " + duration + "ms");
  return duration;
}

export function calculateSuccessRate(totalTests, passedTests) {
  const failedTests = totalTests - passedTests;
  const successRate = (passedTests / totalTests) * 100;
  console.log("Total Tests:", totalTests);
  console.log("Passed Tests:", passedTests);
  console.log("Failed Tests:", failedTests);
  console.log("Success Rate:", successRate);
  return { totalTests, passedTests, failedTests, successRate };
}

export function adjustTimeout(baseTimeout, multiplier) {
  let result = baseTimeout * multiplier;
  if (result > 30000) {
    result = result % 30000;
  }
  console.log("Original timeout:", baseTimeout);
  console.log("Adjusted timeout:", result);
  return result;
}

export function incrementTestCounter(currentCount) {
  console.log("Original:", currentCount);
  let result = currentCount + 1;
  console.log("After +1:", result);
  result += 5;
  console.log("After +5:", result);
  return result;
}

export function processTestEnvironment(environmentName) {
  const normalizedName = environmentName.toLowerCase();
  const baseURL = `https://${normalizedName}.example.com`;
  const displayName = environmentName.toUpperCase();
  console.log("Original:", environmentName);
  console.log("Normalized:", normalizedName);
  console.log("Base URL:", baseURL);
  console.log("Display Name:", displayName);
  return {
    originalName: environmentName,
    normalizedName,
    baseURL,
    displayName,
  };
}

export function extractTestInfo(testResultString) {
  const parts = testResultString.split(":");
  const testName = parts[0];
  const status = parts[1];
  const durationStr = parts[2];
  const duration = durationStr.replace("ms", "");
  console.log("Extracting from:", testResultString);
  console.log("Test Name:", testName);
  console.log("Status:", status);
  console.log("Duration:", duration);
  return { testName, status, duration };
}

export function buildTestSummary(
  testName,
  environment,
  userCount,
  avgResponseTime
) {
  const totalExecutionTime = userCount * avgResponseTime;
  const summary = `
Test Summary Report
==================
Test Name: ${testName}
Environment: ${environment}
User Count: ${userCount}
Average Response Time: ${avgResponseTime}ms
Total Execution Time: ${totalExecutionTime}ms
`;
  console.log(summary);
  return summary;
}

generateTestUserName("testuser");
buildTestURL("staging", "api/users", "12345");
createTestMessage("Login Test", "PASSED", 250);
calculateResponseTime(1000, 1500);
calculateSuccessRate(100, 85);
adjustTimeout(5000, 8);
incrementTestCounter(10);
processTestEnvironment("Production");
extractTestInfo("LoginTest:PASSED:250ms");
buildTestSummary("API Test", "staging", 50, 200);
