// foundation -demo.js
// This script is a complete QA automation workflow:
// - Environment varification (Task 1)
// - Test data and validation (Task 2)
// - Test execution helpers (Task 3)
// - Simulated Login test scenario

import { displayEnvironmentInfo } from "./task01/verify-setup.js";

import {
  validateEmail,
  generateUniqueEmail,
  logTestConfiguration,
} from "./task02/test-data-config.js";

import {
  startTestsuite,
  endTestSuite,
  logTestStep,
  generateTestReport,
  debugVariable,
  compareExpectedActual,
  logSystemInfo,
} from "./task03/test-execution-helpers.js";

function runFoundationDemo() {
  console.log("=======Environment setup=========");
  displayEnvironmentInfo();

  const suiteName = "Login Test Suite";
  const startTime = startTestsuite(suiteName);

  // Generate test email
  const email = generateUniqueEmail("demoUser");

  logSystemInfo("email", email);

  const validEmail = validateEmail(email);

  logSystemInfo("validEmail", validEmail);

  // Log test steps
  logTestStep(1, "Navigate to login page", "pass");
  logTestStep(2, "Enter email and password", "pass");
  logTestStep(3, "Click login button", validEmail ? "pass" : "fail");
  logTestStep(4, "Verify login success message", "pass");

  // Debug variables and compare expected vs actual
  debugVariable("Test Email", email);
  compareExpectedActual(true, validEmail);

  // End suite
  endTestSuite(suiteName, startTime);

  // Generate test report
  generateTestReport({
    passed: validEmail ? 4 : 3,
    failed: validEmail ? 0 : 1,
    skipped: 0,
  });
}

runFoundationDemo();
