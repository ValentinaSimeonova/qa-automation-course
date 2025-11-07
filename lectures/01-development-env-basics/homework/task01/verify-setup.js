function checkNodeVersion() {
  let nodeVersion = process.version;

  console.log("Node.js version:", nodeVersion);
}
//checkNodeVersion();

function checkNpmVersion() {
  let npmVersion = process.env.npm_version || "Not available";
  console.log("NPM version:", npmVersion);
}
//checkNpmVersion();

function displayEnvironmentInfo() {
  let os = process.platform;
  let cwd = process.cwd();
  checkNodeVersion();
  checkNpmVersion();

  console.log("Operating System:", os);
  console.log("Current Working Directory:", cwd);
}

displayEnvironmentInfo();

export { displayEnvironmentInfo };
