export class SessionFormPage {
  constructor(page) {
    this.page = page;
    this.url = new URL(
      "../../../10-advanced-ui-interactions/homework/pages/registration-form.html",
      import.meta.url
    ).href;
    // Locators
    this.formatDropDown = this.page.locator("#session-format");
    this.topics = {
      integrations: page.locator("#topic-integrations"),
      scaling: page.locator("#topic-scaling"),
    };

    this.audience = {
      beginner: page.locator("#level-beginner"),
      intermediate: page.locator("#level-intermediate"),
      advanced: page.locator("#level-advanced"),
    };

    this.fileInput = this.page.locator("#materials");
    this.codeOfConduct = this.page.locator("#code-of-conduct");
    this.submitButton = this.page.locator("#submit-proposal");
  }
  // Navigation
  async navigate() {
    await this.page.goto(this.url);
    console.log("Navigate to Registration form");
  }
  // Methods
  async selectFormat(valueOrLabel) {
    await this.formatDropDown.selectOption(valueOrLabel);
  }
  async setTopics(items = [], shouldCheck = true) {
    for (const topic of items) {
      const locator = this.topics[topic];
      if (!locator) {
        console.log(`Unknown topic: ${topic}`);
        continue;
      }
      if (shouldCheck) {
        await locator.check();
      } else {
        await locator.uncheck();
      }
    }
  }

  async selectAudience(level) {
    const locator = this.audience[level];
    if (!locator) throw new Error(`Unknown audience level: ${level}`);
    await locator.check();
  }
  async uploadFile(filepath) {
    await this.fileInput.setInputFiles(filepath);
  }

  async acceptCodeOfConduct() {
    await this.codeOfConduct.check();
  }

  async clickSubmit() {
    await this.submitButton.click();
  }
  // High-level full flow
  async completeSubmission(data) {
    await this.selectFormat(data.format);
    await this.setTopics(data.topics, true);
    await this.selectAudience(data.level);
    await this.uploadFile(data.files);
    await this.acceptCodeOfConduct();
    await this.clickSubmit();
  }
}
