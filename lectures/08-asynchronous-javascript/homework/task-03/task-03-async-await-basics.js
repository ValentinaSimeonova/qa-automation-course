import { simulateApiCall } from "../task-02/task-02-then-catch.js";

async function runSingleOperation(name, shouldFail) {
  console.log("Starting log:", name);

  const result = await simulateApiCall(name, shouldFail);
  console.log(`Received result for ${name}:`, result);
  return result;
}
//  sccess call
runSingleOperation("login", false)
  .then(function (value) {
    console.log("runSingleOperation returned:", value);
  })
  .catch(function (error) {
    console.log("Unexpected error from runSingleOperation:", error.message);
  });
//  failure
runSingleOperation("broken", true)
  .then((value) => console.log(" Should not reach here", value))
  .catch((error) => console.log(" Caught error:", error.message));

export { runSingleOperation };
