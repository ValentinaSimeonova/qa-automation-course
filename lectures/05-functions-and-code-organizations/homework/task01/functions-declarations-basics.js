function countPassedTests(results) {
  let count = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "PASS") {
      count++;
    }
  }
  return count;
}

function formatExecutionTime(milliseconds) {
  if (milliseconds < 1000) {
    return milliseconds + "ms";
  } else {
    return (milliseconds / 1000).toFixed(1) + "s";
  }
}

function findFailedTests(testNames, testResults) {
  let failedTests = [];
  for (let i = 0; i < testResults.length; i++)
    if (testResults[i] === "FAIL") {
      failedTests.push(testNames[i]);
    }
  return failedTests;
}

let results = ["PASS", "FAIL", "SKIP"];
let times = 500;
let names = ["login_test", "logout_test", "register_test"];
//let results = ["PASS", "FAIL", "PASS"];
let failures = findFailedTests(names, results);

console.log("Count Passed Tests:", countPassedTests(results));
console.log("Format Exacution Time:", formatExecutionTime(times));
console.log("Failed tests:", failures);
