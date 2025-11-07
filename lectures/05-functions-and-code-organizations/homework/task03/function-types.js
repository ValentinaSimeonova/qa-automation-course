function formatTestResultDecl(testName, status) {
  let icon = status === "PASS" ? "✅" : "❌";
  return icon + " " + testName + " : " + status;
}

let formatTestResultExpr = function (testName, status) {
  let icon = status === "PASS" ? "✅" : "❌";
  return icon + " " + testName + " : " + status;
};

let formatTestResultArrow = (testName, status) => {
  let icon = status === "PASS" ? "✅" : "❌";
  return icon + " " + testName + " : " + status;
};

function calculateAverageDecl(numbers) {
  let sum = numbers.reduce(function (total, num) {
    return total + num;
  }, 0);
  return sum / numbers.length;
}

let calculateAverageExpr = function (numbers) {
  let sum = numbers.reduce(function (total, num) {
    return total + num;
  }, 0);
  return sum / numbers.length;
};

let calculateAverageArrow = (numbers) => {
  let sum = numbers.reduce((total, num) => {
    return total + num;
  }, 0);
  return sum / numbers.length;
};

console.log(formatTestResultDecl("login_test", "PASS"));
console.log(formatTestResultExpr("checkout_test", "FAIL"));
console.log(formatTestResultArrow("profile_test", "PASS"));

console.log("calculateAverageDecl:", calculateAverageDecl([10, 20, 30]));
console.log("calculateAverageExpr:", calculateAverageExpr([10, 20, 30]));
console.log("calculateAverageArrow:", calculateAverageArrow([10, 20, 30]));
