function validateRequired(value, fieldName) {
  if (!value) {
    throw new Error(fieldName + " is required");
  }
}
function validateArray(data, fieldName) {
  if (!Array.isArray(data)) {
    throw new TypeError(fieldName, +"must be an array");
  }
}
function validateRange(value, min, max, fieldName) {
  if (value < min || value > max) {
    throw new RangeError(`${fieldName} must be between ${min} and ${max}`);
  }
}
function validateEmail(email) {
  if (
    !email ||
    !email.includes("@") ||
    !email.includes(".") ||
    email.length < 5
  ) {
    throw new Error("Invalid email format");
  }
  return true;
}
function validatePassword(password) {
  if (!password) {
    throw new Error("Password does not meet minimum requirements");
  }

  if (password.length < 8) {
    throw new Error("Password does not meet minimum requirements");
  }

  let numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  let hasNumber = false;

  for (let digit of numbers) {
    if (password.includes(digit)) {
      hasNumber = true;
      break;
    }
  }

  if (!hasNumber) {
    throw new Error("Password does not meet minimum requirements");
  }

  return true;
}
function validateTestResults(results) {
  validateArray(results, "Test results");

  for (let i = 0; i < results.length; i++) {
    const result = results[i];

    if (!result || typeof result !== "object") {
      throw new Error(`Invalid test result at index ${i}`);
    }

    let validStatuses = ["PASS", "FAIL", "SKIP"];
    if (!validStatuses.includes(result.status)) {
      throw new Error(`Invalid test result at index ${i}`);
    }

    if (typeof result.duration !== "number" || result.duration < 0) {
      throw new Error(`Invalid test result at index ${i}`);
    }
  }

  return true;
}

console.log("--- Demo: validateRequired ---");
try {
  validateRequired("", "Username");
} catch (error) {
  console.log(error.name + ": " + error.message);
}

console.log("---Demo: validateArray---");
try {
  validateArray("notArray", "Test results");
} catch (error) {
  console.log(error.name + ": " + error.message);
}

console.log("--- Demo: validateRange ---");
try {
  validateRange(150, 1, 100, "Age");
} catch (error) {
  console.log(error.name + ": " + error.message);
}

console.log("--- Demo: validateEmail ---");
try {
  validateEmail("invalidEmail");
} catch (error) {
  console.log(error.name + ": " + error.message);
}

console.log("--- Demo: validatePassword ---");
try {
  validatePassword("nonumberpass");
} catch (error) {
  console.log(error.name + ": " + error.message);
}
console.log("--- Demo: validateTestResults---");
try {
  validateTestResults([
    { testName: "login", status: "PASS", duration: 120 },
    { testName: "Logout", status: "INVALID", duration: 70 },
  ]);
} catch (error) {
  console.log(error.name + ": " + error.message);
}
