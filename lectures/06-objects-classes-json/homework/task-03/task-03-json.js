let userProfile = {
  username: "Todor Ivanov",
  email: "todor@example.com",
  role: "QA",
  active: true,
};

let caseList = [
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

function toJson(value) {
  return JSON.stringify(value);
}

function fromJson(jsonString) {
  return JSON.parse(jsonString);
}

let userProfileJson = toJson(userProfile);
console.log("User Profile Type Before:", typeof userProfile);
console.log("User Profile Type After:", typeof userProfileJson);
console.log("User Profile JSON:", userProfileJson);

let parsedUser = fromJson(userProfileJson);
console.log("Parsed User Email:", parsedUser.email);
console.log("Parsed User Role:", parsedUser.role);

let caseListJson = toJson(caseList);
console.log("Case List JSON:", caseListJson);

let parsedCaseList = fromJson(caseListJson);
console.log("Parsed Case List Length:", parsedCaseList.length);
console.log("First Test Name:", parsedCaseList[0].name);
