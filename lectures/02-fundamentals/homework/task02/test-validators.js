export function validateStatusCode(expectedCode, actualCode) {
  const strictResult = expectedCode === actualCode;
  const looseResult = expectedCode == actualCode;
  console.log("Expected:", expectedCode);
  console.log("Actual:", actualCode);
  console.log("Strict equality (===):", strictResult);
  console.log("Loose equality (==):", looseResult);
  return strictResult;
}

export function validateResponseTime(actualTime, maxAllowedTime) {
  const result = actualTime <= maxAllowedTime;
  console.log(
    `Response time ${actualTime}ms is within limit ${maxAllowedTime}ms: ${result}`
  );
  return result;
}

export function validatePerformanceRange(responseTime, minTime, maxTime) {
  const result = responseTime >= minTime && responseTime <= maxTime;
  console.log(
    `Response time ${responseTime}ms is within range ${minTime}-${maxTime}ms: ${result}`
  );
  return result;
}

export function compareVersions(currentVersion, requiredVersion) {
  const result = currentVersion !== requiredVersion;
  console.log("Current version:", currentVersion);
  console.log("Required version:", requiredVersion);
  console.log("Versions are different:", result);
  return result;
}

export function validateErrorMessage(errorMessage) {
  const lowerMessage = errorMessage.toLowerCase();
  const containsError = lowerMessage.includes("error");
  const position = lowerMessage.indexOf("error");
  console.log("Message:", errorMessage);
  console.log("Position of 'error':", position);
  console.log("Contains error text:", containsError);
  return containsError;
}

export function extractUserIdFromResponse(responseText) {
  const markerPosition = responseText.indexOf("ID: ");
  const extractedId = responseText.slice(markerPosition + 4).trim();
  console.log("Response:", responseText);
  console.log("Marker position:", markerPosition);
  console.log("Extracted ID:", extractedId);
  return extractedId;
}

export function validateEmailFormat(email) {
  const hasAt = email.includes("@");
  const hasDot = email.includes(".");
  const atPosition = email.indexOf("@");
  const lastDotPosition = email.lastIndexOf(".");
  const atBeforeDot = atPosition < lastDotPosition;
  console.log("Email:", email);
  console.log("Has @:", hasAt);
  console.log("Has .:", hasDot);
  console.log("@ position:", atPosition);
  console.log("Last . position:", lastDotPosition);
  console.log("@ before .:", atBeforeDot);
  const isValid = hasAt && hasDot && atBeforeDot;
  return isValid;
}

export function processTestDataCSV(csvString) {
  const testNames = csvString.split(",");
  console.log("Original CSV string:", csvString);
  console.log("Resulting array:", testNames);
  return testNames;
}

export function normalizeTestName(testName) {
  console.log("Original:", testName);
  let normalized = testName.trim();
  console.log("After trim:", normalized);
  normalized = normalized.toLowerCase();
  console.log("After toLowerCase:", normalized);
  normalized = normalized.replace(/ /g, "_");
  console.log("After replace spaces:", normalized);
  normalized = normalized.slice(0, 20);
  console.log("After slice to 20 chars:", normalized);
  return normalized;
}

export function validateCompleteAPIResponse(
  statusCode,
  responseTime,
  hasData,
  errorCount
) {
  const condition1 =
    statusCode === 200 && responseTime < 1000 && hasData === true;
  const condition2 = errorCount === 0;
  const result = condition1 && condition2;
  console.log("Status code is 200:", statusCode === 200);
  console.log("Response time < 1000ms:", responseTime < 1000);
  console.log("Has data:", hasData === true);
  console.log("Error count is 0:", errorCount === 0);
  console.log("Final result:", result);
  return result;
}

export function checkTestEnvironmentAccess(
  userRole,
  isAuthenticated,
  environment
) {
  const roleAllowed = userRole === "admin" || userRole === "tester";
  const authenticated = isAuthenticated === true;
  const envAllowed = environment === "dev" || environment === "staging";
  const result = roleAllowed && authenticated && envAllowed;
  console.log("Role allowed (admin or tester):", roleAllowed);
  console.log("Is authenticated:", authenticated);
  console.log("Environment allowed (dev or staging):", envAllowed);
  console.log("Access granted:", result);
  return result;
}

export function validateTestNotFailed(hasErrors, isCancelled, isTimeout) {
  const notHasErrors = !hasErrors;
  const notCancelled = !isCancelled;
  const notTimeout = !isTimeout;
  const result = notHasErrors && notCancelled && notTimeout;
  console.log("NOT hasErrors:", notHasErrors);
  console.log("NOT isCancelled:", notCancelled);
  console.log("NOT isTimeout:", notTimeout);
  console.log("Test did not fail:", result);
  return result;
}

export function complexValidationScenario(
  statusCode,
  responseTime,
  userRole,
  dataCount,
  environment
) {
  const fastSuccess = statusCode === 200 && responseTime < 500;
  const adminDev = userRole === "admin" && environment === "dev";
  const result = fastSuccess || adminDev;
  console.log("Status 200 and response < 500ms:", fastSuccess);
  console.log("Admin in dev environment:", adminDev);
  console.log("Complex validation result:", result);
  return result;
}

validateStatusCode(200, 200);
validateStatusCode(200, "200");
validateResponseTime(850, 1000);
validatePerformanceRange(500, 100, 1000);
compareVersions("1.2.3", "1.2.4");
validateErrorMessage("An error occurred during login");
extractUserIdFromResponse("User created successfully with ID: 12345");
validateEmailFormat("test@example.com");
processTestDataCSV("test1,test2,test3,test4");
normalizeTestName("  My Test Name With Spaces  ");
validateCompleteAPIResponse(200, 800, true, 0);
checkTestEnvironmentAccess("tester", true, "dev");
validateTestNotFailed(false, false, false);
complexValidationScenario(200, 450, "user", 100, "staging");
