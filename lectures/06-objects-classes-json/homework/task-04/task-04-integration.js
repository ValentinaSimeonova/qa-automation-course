class TestUser {
  constructor(username, email, password, role, active = true) {
    this.username = username;
    this.email = email;
    this.password = password;
    this.role = role;
    this.active = active;
  }

  isValidEmail() {
    return this.email.includes("@") && this.email.length >= 5;
  }

  isValidPassword() {
    return this.password.length >= 8;
  }

  validate() {
    return this.isValidEmail() && this.isValidPassword();
  }

  getInfo() {
    return `User name: ${this.username}, Role:${this.role}, Active Status:${this.active}`;
  }
}

class TestCase {
  constructor(name, description) {
    this.name = name;
    this.description = description;
    this.status = "PENDING";
    this.duration = 0;
  }
  start() {
    this.status = "RUNNING";
  }
  complete(status, durationMs) {
    this.status = status;
    this.duration = durationMs;
  }
  getSummary() {
    let formattedDuration =
      this.duration >= 1000
        ? (this.duration / 1000).toFixed(1) + "s"
        : this.duration + "ms";
    return `Name: ${this.name}, Status: ${this.status}, Duration: ${formattedDuration}`;
  }
}

function toJson(value) {
  return JSON.stringify(value);
}

function fromJson(jsonString) {
  return JSON.parse(jsonString);
}

let users = [
  new TestUser("Ivan", "ivan@example.com", "password123", "QA", true),
  new TestUser("Todor", "todor@example.com", "password987", "Developer", false),
];

let cases = [
  { name: "login_test", status: "PASS", duration: 250, priority: "high" },
  { name: "logout_test", status: "FAIL", duration: 180, priority: "medium" },
  { name: "register_test", status: "PASS", duration: 1200, priority: "high" },
  { name: "profile_test", status: "SKIP", duration: 0, priority: "low" },
];

cases[0].status = "FAIL";
cases[0].duration = 200;
cases[1].status = "PASS";

let failedTests = cases.filter((test) => test.status === "FAIL");

let highPriorityNames = cases
  .filter((test) => test.priority === "high")
  .map((test) => test.name);

let totalDuration = cases.reduce((sum, test) => sum + test.duration, 0);

console.log("=== BASIC METRICS ===");
console.log("Total test cases:", cases.length);
console.log("Total duration:", totalDuration + "ms");
console.log("Failed tests:", failedTests.length);

console.log("\n=== PRIORITY HIGHLIGHTS ===");
console.log("High priority test names:", highPriorityNames);

console.log("\n=== USER VALIDATION ===");
for (let i = 0; i < users.length; i++) {
  let user = users[i];
  console.log(user.getInfo(), "| Valid:", user.validate());
}

console.log("\n=== JSON SUMMARY ===");
let report = {
  suiteName: "Example Suite",
  environment: "Staging",
  totalCases: cases.length,
  failedCount: failedTests.length,
  highPriorityNames: highPriorityNames,
};

let reportJson = toJson(report);
console.log("JSON report string:", reportJson);

let parsedReport = fromJson(reportJson);
console.log("Parsed report - Environment:", parsedReport.environment);
