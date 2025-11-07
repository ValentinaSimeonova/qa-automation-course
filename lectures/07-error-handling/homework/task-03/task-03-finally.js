let connected = false;

function connect() {
  if (connected) {
    console.log("Already connected");
  } else {
    connected = true;
    console.log("Connected");
  }
}
function disconnect() {
  if (connected) {
    connected = false;
    console.log("Disconected");
  } else {
    console.log("Already disconected");
  }
}
function runOperation(config) {
  if (!connected) {
    throw new Error("Not connceted");
  }
  if (config.shouldFail === true) {
    throw new Error("Operation failed:" + config.name);
  }
  return { ok: true, name: config.name };
}

function runWithCleanup(config) {
  connect();
  let result;
  try {
    result = runOperation(config);
    console.log("Success:", result);
  } catch (error) {
    console.log("Error:", error.message);
    result = { ok: false };
  } finally {
    disconnect();
  }

  return result;
}

console.log("--- Demo: Successful Operation ---");
runWithCleanup({ name: "UploadData", shouldFail: false });

console.log("--- Demo: Failed Operation ---");
runWithCleanup({ name: "DeleteUser", shouldFail: true });
