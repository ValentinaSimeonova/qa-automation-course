function startTestsuite(suiteName) {
  console.log("\n===STARTING TEST SUTE===");
  console.log(`Suite Name: ${suiteName}`);
  const stratTime = new Date().toISOString();
  console.log(`Start Time: ${stratTime}`);
  console.log("=================================");
  return stratTime;
}
//startTestsuite("userTest");

function endTestSuite(suiteName, startTime) {
  console.log(`\n===ENDING TEST SUITE: ${suiteName}===`);
  const endTime = new Date();
  const duration = endTime - new Date(startTime);

  console.log(`Test suite ${suiteName} completed.`);
  console.log(`Duration: ${duration} ms`);

  return duration;
}
//endTestSuite();
function logTestStep(stepNumber, description, status) {
  const timestamp = new Date().toLocaleTimeString();
  const message = `[Step ${stepNumber}] ${description} | Status: ${status.toUpperCase()} | Time: ${timestamp}`;

  if (status.toLowerCase() === "pass") {
    console.log(message);
  } else if (status.toLowerCase() === "fail") {
    console.error(message);
  } else {
    console.warn(
      `[Step ${stepNumber}] ${description} | Status: UNKNOWN | Time: ${timestamp}`
    );
  }
}
//logTestStep(1, "User navigates to login page", "pass");
//logTestStep(3,"User enter invalid password", "fail");

function generateTestReport(testResult) {
  const { passed = 0, failed = 0, skipped = 0 } = testResult;
  const total = passed + failed + skipped;

  let passPercentage;
  if (total > 0) {
    passPercentage = (passed / total) * 100;
    passPercentage = passPercentage.toFixed(2);
  } else {
    passPercentage = 0;
  }
  const summary = {
    total,
    passed,
    failed,
    skipped,
    passPercentage: Number(passPercentage),
  };
  console.log("\n===TEST REPORT===");
  console.log(`Total Tests: ${summary.total}`);
  console.log(`Passed: ${summary.passed}`);
  console.log(`Failed: ${summary.failed}`);
  console.log(`Skipped: ${summary.skipped}`);
  console.log(`Pass Percentage: ${summary.passPercentage}%`);
  console.log("===================");

  return summary;
}
const results = { passed: 10, failed: 3, skipped: 2 };
const summary = generateTestReport(results);
console.log(summary);

function debugVariable(variableName, variableValue) {
  console.log("\n===DEBUG VARIABLE===");
  console.log(`Name: ${variableName}`);
  console.log(`Value:`, variableValue);
  console.log(`Type: ${typeof variableValue}`);
  console.log("========================");
}
let userCount = 21;
let userName = "Mateo";
debugVariable("userCount:", userCount);
debugVariable("userName:", userName);

function compareExpectedActual(expected, actual) {
  const result = expected === actual;
  console.log("Expected:", expected);
  console.log("Actual:", actual);
  console.log("Match:", result);

  return result;
}
compareExpectedActual("3", 3);

function logSystemInfo(variableName, variableValue) {
  const timestamp = Date.now();
  const type = typeof variableValue;

  console.log("System Info");
  console.log(`Timestamp: ${timestamp}`);
  console.log(`Variable Name: ${variableName}`);
  console.log(`Variable Value:`, variableValue);
  console.log(`Variable Type: ${type}`);

  return {
    timestamp,
    variableName,
    variableValue,
    type,
  };
}
logSystemInfo("userCount", 10);

export {
  startTestsuite,
  endTestSuite,
  logTestStep,
  generateTestReport,
  debugVariable,
  compareExpectedActual,
  logSystemInfo,
};
