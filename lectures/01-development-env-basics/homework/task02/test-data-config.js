//At the top of the file, create constants for:

const BASE_URL = "https://demo-qa-site.com";
const DEFAULT_TIMEOUT = 30000;
const API_ENDPOINTS = {
  login: BASE_URL + "/api/login",
  users: BASE_URL + "api/users",
  products: BASE_URL + "/api/products",
};
console.log(BASE_URL);
console.log(
  `Login: ${API_ENDPOINTS.login}, Users: ${API_ENDPOINTS.users}, Products: ${API_ENDPOINTS.products}`
);

//Create variables for common test data:

let testUserEmail = "testerexample@.com";
let testUserPassword = "testPass123!";
let adminUserEmail = "admintest@.com";
let expectedWelcomeMessage = "Welcome to your dashboard!";

//Create boolean flags for:

let debugMode = true;
let runSlowTests = false;
let useTestData = true;

//Build Data Validation Functions

function validateEmail(testUserEmail) {
  if (testUserEmail.includes("@") && testUserEmail.includes(".")) {
    console.log(`Validation result for "${testUserEmail}": true`);
    return true;
  } else {
    console.log(`Validation result for "${testUserEmail}": false`);
    return false;
  }
}
validateEmail(testUserEmail);

function generateUniqueEmail(baseName) {
  let timestamp = Date.now();
  let uniqueEmail = baseName + timestamp + "testmail.com";

  console.log(`Generate email: ${uniqueEmail}`);
  return uniqueEmail;
}
generateUniqueEmail("bob");

function logTestConfiguration() {
  let timestamp = new Date();
  console.log("Test Configuration");
  console.log("Base URL:" + BASE_URL);
  console.log(
    `Login: ${API_ENDPOINTS.login}, Users: ${API_ENDPOINTS.users}, Products: ${API_ENDPOINTS.products}`
  );
}
logTestConfiguration();

export {
  testUserEmail,
  testUserPassword,
  adminUserEmail,
  expectedWelcomeMessage,
  debugMode,
  runSlowTests,
  useTestData,
  validateEmail,
  generateUniqueEmail,
  logTestConfiguration,
};
