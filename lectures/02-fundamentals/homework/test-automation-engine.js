import {
  generateTestUserName,
  buildTestURL,
  calculateResponseTime,
  calculateSuccessRate,
} from "./task01/test-data-generators.js";

import { validateCompleteAPIResponse } from "./task02/test-validators.js";

import {
  determineTestAction,
  handleTestEnvironment,
  getTestStatus,
  processHTTPStatusCode,
} from "./task03/test-decision-engine.js";

function executeTestScenario(
  scenarioName,
  environment,
  userRole,
  expectedResults
) {
  console.log("\n========================================");
  console.log(`Executing Test Scenario: ${scenarioName}`);
  console.log("========================================\n");

  const testUser = generateTestUserName("testuser");
  console.log("Generated test user:", testUser);

  const testURL = buildTestURL(environment, "api/test", testUser);
  console.log("Test URL:", testURL);

  const envConfig = handleTestEnvironment(environment);
  console.log("Environment config:", envConfig);

  const startTime = Date.now();
  const endTime = startTime + 750;
  const responseTime = calculateResponseTime(startTime, endTime);
  console.log("Response time:", responseTime + "ms");

  const isValidResponse = validateCompleteAPIResponse(
    expectedResults.statusCode,
    responseTime,
    expectedResults.hasData,
    expectedResults.errorCount
  );
  console.log("API response valid:", isValidResponse);

  const testResult = isValidResponse ? "pass" : "fail";
  const action = determineTestAction(testResult, 0);
  console.log("Test result:", testResult);
  console.log("Action determined:", action);

  const statusMessage = processHTTPStatusCode(expectedResults.statusCode);
  console.log("Status message:", statusMessage);

  return {
    scenarioName,
    environment,
    userRole,
    testUser,
    testURL,
    config: envConfig,
    responseTime,
    isValid: isValidResponse,
    result: testResult,
    action,
    statusMessage,
  };
}

function runTestAutomationDemo() {
  console.log("\n");
  console.log("╔════════════════════════════════════════════════════════════╗");
  console.log("║         TEST AUTOMATION ENGINE - FULL DEMO                 ║");
  console.log("╚════════════════════════════════════════════════════════════╝");

  const scenarios = [
    {
      name: "Login API Test",
      environment: "development",
      userRole: "tester",
      expectedResults: {
        statusCode: 200,
        hasData: true,
        errorCount: 0,
      },
    },
    {
      name: "User Registration Test",
      environment: "staging",
      userRole: "admin",
      expectedResults: {
        statusCode: 201,
        hasData: true,
        errorCount: 0,
      },
    },
    {
      name: "Performance Load Test",
      environment: "production",
      userRole: "admin",
      expectedResults: {
        statusCode: 200,
        hasData: true,
        errorCount: 0,
      },
    },
  ];

  const results = [];

  scenarios.forEach((scenario) => {
    const result = executeTestScenario(
      scenario.name,
      scenario.environment,
      scenario.userRole,
      scenario.expectedResults
    );
    results.push(result);
  });

  console.log("\n========================================");
  console.log("FINAL TEST METRICS");
  console.log("========================================\n");

  const totalTests = results.length;
  const passedTests = results.filter((r) => r.result === "pass").length;
  const metrics = calculateSuccessRate(totalTests, passedTests);

  console.log("Total Tests Run:", metrics.totalTests);
  console.log("Tests Passed:", metrics.passedTests);
  console.log("Tests Failed:", metrics.failedTests);
  console.log("Success Rate:", metrics.successRate.toFixed(2) + "%");

  console.log("\n========================================");
  console.log("INDIVIDUAL TEST RESULTS");
  console.log("========================================\n");

  results.forEach((result, index) => {
    console.log(`${index + 1}. ${result.scenarioName}`);
    console.log(`   Environment: ${result.environment}`);
    console.log(`   Status: ${getTestStatus(result.result === "pass")}`);
    console.log(`   Response Time: ${result.responseTime}ms`);
    console.log(`   Action: ${result.action}`);
    console.log("");
  });

  console.log("========================================");
  console.log("TEST AUTOMATION DEMO COMPLETED");
  console.log("========================================\n");
}

runTestAutomationDemo();
