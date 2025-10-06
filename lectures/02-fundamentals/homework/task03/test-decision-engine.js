export function determineTestAction(testResult, retryCount) {
  if (testResult === "pass") {
    console.log("Test passed successfully!");
    return "complete";
  } else if (testResult === "fail" && retryCount < 3) {
    console.log("Test failed, retrying...");
    return "retry";
  } else if (testResult === "fail" && retryCount >= 3) {
    console.log("Test failed after maximum retries. Aborting.");
    return "abort";
  } else {
    console.log("Unknown test result. Investigation needed.");
    return "investigate";
  }
}

export function validateTestData(email, password, age) {
  console.log("Validating email...");
  if (email !== "" && email.includes("@")) {
    console.log("Email is valid");
    console.log("Validating password...");
    if (password.length >= 8) {
      console.log("Password is valid");
      console.log("Validating age...");
      if (age >= 18 && age <= 100) {
        console.log("Age is valid");
        return "valid";
      } else {
        console.log("Age validation failed");
        return "Age must be between 18 and 100";
      }
    } else {
      console.log("Password validation failed");
      return "Password must be at least 8 characters";
    }
  } else {
    console.log("Email validation failed");
    return "Email must not be empty and must contain @";
  }
}

export function processTestResults(totalTests, passedTests, environment) {
  const failedTests = totalTests - passedTests;
  const successRate = (passedTests / totalTests) * 100;
  let grade;

  let excellentThreshold = 95;
  let goodThreshold = 85;
  let acceptableThreshold = 70;

  if (environment === "production") {
    excellentThreshold = 100;
    goodThreshold = 90;
    acceptableThreshold = 75;
  }

  if (successRate >= excellentThreshold) {
    grade = "excellent";
  } else if (successRate >= goodThreshold) {
    grade = "good";
  } else if (successRate >= acceptableThreshold) {
    grade = "acceptable";
  } else {
    grade = "needs improvement";
  }

  console.log("Total Tests:", totalTests);
  console.log("Passed Tests:", passedTests);
  console.log("Failed Tests:", failedTests);
  console.log("Success Rate:", successRate + "%");
  console.log("Environment:", environment);
  console.log("Grade:", grade);

  return {
    totalTests,
    passedTests,
    failedTests,
    successRate,
    grade,
  };
}

export function getTestStatus(isPassed) {
  const status = isPassed ? "PASSED" : "FAILED";
  console.log(status);
  return status;
}

export function determineTimeout(environment) {
  const timeout = environment === "production" ? 30000 : 10000;
  console.log("Environment:", environment);
  console.log("Timeout:", timeout);
  return timeout;
}

export function formatTestDuration(durationMs) {
  const formatted =
    durationMs < 1000 ? durationMs + "ms" : durationMs / 1000 + "s";
  console.log("Original:", durationMs);
  console.log("Formatted:", formatted);
  return formatted;
}

export function getTestPriority(errorCount, responseTime) {
  const priority =
    errorCount > 0 ? "high" : responseTime > 1000 ? "medium" : "low";
  console.log("Error count:", errorCount);
  console.log("Response time:", responseTime);
  console.log("Priority:", priority);
  return priority;
}

export function handleTestEnvironment(environment) {
  let config;

  switch (environment) {
    case "development":
      console.log("Using dev settings");
      config = { timeout: 5000, debug: true, retries: 5 };
      break;
    case "staging":
      console.log("Using staging settings");
      config = { timeout: 15000, debug: true, retries: 3 };
      break;
    case "production":
      console.log("Using production settings");
      config = { timeout: 30000, debug: false, retries: 1 };
      break;
    default:
      console.log("Unknown environment");
      config = { timeout: 10000, debug: false, retries: 2 };
  }

  return config;
}

export function processHTTPStatusCode(statusCode) {
  let message;

  switch (statusCode) {
    case 200:
      message = "Success - Request completed";
      break;
    case 201:
      message = "Created - Resource created successfully";
      break;
    case 400:
      message = "Bad Request - Check your data";
      break;
    case 401:
      message = "Unauthorized - Authentication required";
      break;
    case 404:
      message = "Not Found - Resource doesn't exist";
      break;
    case 500:
      message = "Server Error - Internal server error";
      break;
    default:
      message = "Unexpected status code: " + statusCode;
  }

  console.log(message);
  return message;
}

export function selectTestDataSet(testType) {
  let dataSet;

  switch (testType) {
    case "login":
      dataSet = [
        { username: "user1", password: "pass123" },
        { username: "user2", password: "pass456" },
      ];
      break;
    case "registration":
      dataSet = [
        { email: "test1@test.com", username: "newuser1" },
        { email: "test2@test.com", username: "newuser2" },
      ];
      break;
    case "api":
      dataSet = [
        { endpoint: "/api/users", method: "GET" },
        { endpoint: "/api/posts", method: "POST" },
      ];
      break;
    case "performance":
      dataSet = [
        { scenario: "load", users: 100 },
        { scenario: "stress", users: 500 },
      ];
      break;
    default:
      dataSet = [];
  }

  console.log("Test type:", testType);
  console.log("Data set count:", dataSet.length);
  return dataSet;
}

export function complexTestDecision(
  userRole,
  environment,
  testType,
  hasPermission
) {
  let result;

  if (userRole === "admin") {
    if (environment === "production") {
      if (testType === "critical") {
        console.log(
          "Admin running critical test in production - extra logging enabled"
        );
        result = {
          allowed: true,
          reason: "Admin with critical test",
          logLevel: "detailed",
        };
      } else {
        console.log("Admin running standard test in production");
        result = {
          allowed: true,
          reason: "Admin access",
          logLevel: "standard",
        };
      }
    } else {
      console.log("Admin in non-production environment - all tests allowed");
      result = {
        allowed: true,
        reason: "Admin in non-prod",
        logLevel: "standard",
      };
    }
  } else if (userRole === "tester") {
    if (hasPermission === true) {
      if (environment !== "production") {
        console.log("Tester with permission in non-production environment");
        result = {
          allowed: true,
          reason: "Tester with permission",
          logLevel: "standard",
        };
      } else {
        console.log("Tester denied access to production");
        result = {
          allowed: false,
          reason: "No production access for testers",
          logLevel: "none",
        };
      }
    } else {
      console.log("Tester without permission denied");
      result = { allowed: false, reason: "No permission", logLevel: "none" };
    }
  } else {
    console.log("Unknown role - access denied");
    result = { allowed: false, reason: "Invalid role", logLevel: "none" };
  }

  return result;
}

determineTestAction("pass", 0);
determineTestAction("fail", 2);
determineTestAction("fail", 3);
validateTestData("test@example.com", "password123", 25);
processTestResults(100, 88, "production");
getTestStatus(true);
determineTimeout("production");
formatTestDuration(1500);
getTestPriority(0, 800);
handleTestEnvironment("staging");
processHTTPStatusCode(404);
selectTestDataSet("login");
complexTestDecision("admin", "production", "critical", true);
