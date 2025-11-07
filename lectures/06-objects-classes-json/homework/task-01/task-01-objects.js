let testConfig = {
  suiteName: "testSuite",
  environment: "staging",
  maxTimeoutMs: 3000,
};

testConfig.retryCount = 1;

let testUser1 = {
  username: "Anna Ivanova",
  email: "annaivanova@example.com",
  password: "Annapassword123",
  role: "HR",
  active: true,
};

let testUser2 = {
  username: "Boby Enchev",
  email: "bobyenchev@example.com",
  password: "Bobypassword123",
  role: "QA",
  active: false,
};

let testUser3 = {
  username: "Darina Ilcheva",
  email: "darinailcheva@example.com",
  password: "Darinapassword123",
  role: "Developer",
  active: true,
};

let testCases = [
  { name: "login_test", status: "PASS", duration: 250, priority: "high" },
  { name: "logout_test", status: "FAIL", duration: 180, priority: "medium" },
  { name: "register_test", status: "PASS", duration: 1200, priority: "high" },
  { name: "profile_test", status: "SKIP", duration: 0, priority: "low" },
  {
    name: "reset_password_test",
    status: "PASS",
    duration: 200,
    priority: "medium",
  },
  {
    name: "invalid_discount_test",
    status: "FAIL",
    duration: 500,
    priority: "high",
  },
];

let failedTests = testCases.filter((cases) => cases.status === "FAIL");

let highPriorityNames = testCases
  .filter((cases) => cases.priority === "high")
  .map((cases) => cases.name);

let totalDuration = testCases.reduce((sum, test) => sum + test.duration, 0);

console.log("Test Configuration:", testConfig);
console.log("Test user1 Role:", testUser1["role"]);
console.log("Test user2 Email:", testUser2["email"]);
console.log("Test user3 Username:", testUser3["username"]);
console.log("Test user3 Active:", testUser3["active"]);
console.log("Failed tests:", failedTests);
console.log("High priority test names:", highPriorityNames);
console.log("Total execution time:", totalDuration + "ms");
