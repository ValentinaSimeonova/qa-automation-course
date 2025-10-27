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
let user1 = new TestUser(
  "user1",
  "user1example@.com",
  "testPasswordUser1",
  "QA"
);
console.log("Is valid email:", user1.isValidEmail());
console.log("Is valid password:", user1.isValidPassword());
console.log("Validate email and password:", user1.validate());
console.log(user1.getInfo());

class TestCase {
  constructor(name, description) {
    this.name = name;
    this.description = description;
    this.status = "PENDING";
    this.duration = 0; // ms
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
let test1 = new TestCase("Login_test", "Login functionality");
test1.start();
test1.complete("PASS", 2000);
console.log(test1.getSummary());
