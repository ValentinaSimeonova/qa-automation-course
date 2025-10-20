function isValidEmail(email) {
  const hasAtSymbol = email.includes("@");
  const hasDotSymbol = email.includes(".");
  const isNotEmpty = email.length > 0;
  return hasAtSymbol && hasDotSymbol && isNotEmpty;
}

function formatDuration(milliseconds) {
  if (milliseconds < 1000) {
    return milliseconds + "ms";
  } else {
    return (milliseconds / 1000).toFixed(1) + "s";
  }
}

function generateTestEmail(baseName, domain) {
  if (!domain) {
    domain = "testcompany.com";
  }
  return baseName + "@" + domain;
}

let email = "qa.tester@.com";

console.log("Is valid email - valid  :", isValidEmail(email));
console.log("Is valid email - invalid:", isValidEmail("invalid-email"));
console.log("Is valid email - empty:", isValidEmail(""));

console.log("Format duration < 1000", formatDuration(300));
console.log("Format duration > 1000 ", formatDuration(2500));

console.log("Generate test email without domain:", generateTestEmail("john"));
console.log(
  "Generate test email with domain:",
  generateTestEmail("bob", "dev.com")
);
