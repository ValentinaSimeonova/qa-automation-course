import { simulateApiCall } from "../task-02/task-02-then-catch.js";

async function runSafeOperation(name, shouldFail) {
  console.log(`Starting safe operation: ${name} (willFail: ${shouldFail})`);

  try {
    const result = await simulateApiCall(name, shouldFail);
    console.log(`Success for ${name}:`, result);

    return { ok: true, name: name, status: result.status };
  } catch (error) {
    console.log(`Error in ${name}:`, error.message);
    return { ok: false, name: name, error: error.message };
  }
}
// success case
runSafeOperation("profile", false).then(function (value) {
  console.log("runSafeOperation result (success):", value);
});
// failure case
runSafeOperation("report", true).then(function (value) {
  console.log("runSafeOperation result (failure):", value);
});

export { runSafeOperation };
