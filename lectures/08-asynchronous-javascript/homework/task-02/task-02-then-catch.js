function simulateApiCall(name, shouldFail) {
  console.log(`Starting API call: ${name} (willFail: ${shouldFail})`);
  return new Promise(function (resolve, reject) {
    const delay = Math.floor(Math.random() * 700) + 800;

    setTimeout(function () {
      if (shouldFail) {
        reject(new Error("Request failed:" + name));
      } else {
        resolve({ name: name, status: "OK" });
      }
    }, delay);
  });
}
// Success
simulateApiCall("login", false)
  .then(function (result) {
    console.log("Success result:", result);
  })
  .catch(function (error) {
    console.log("Unexpected error:", error.message);
  });

// Failure
simulateApiCall("broken", true)
  .then(function (result) {
    console.log("Unexpected success:", result);
  })
  .catch(function (error) {
    console.log("Error caught:", error.message);
  });
// Chained
simulateApiCall("process-data", false)
  .then(function (result) {
    console.log("Result", result);
    return { ...result, processed: true };
  })
  .then(function (transformed) {
    console.log("Transformed result:", transformed);
  })
  .catch(function (error) {
    console.log("Error in chain", error.message);
  });

// Testing data
//simulateApiCall("register", false);
//simulateApiCall("fetchDashboard", false);
//simulateApiCall("deleteUser", true)
//.then((result) => console.log("Delete user success:", result))
//.catch((error) => console.log("Handled error:", error.message));
//simulateApiCall("updateProfile", false);

export { simulateApiCall };
