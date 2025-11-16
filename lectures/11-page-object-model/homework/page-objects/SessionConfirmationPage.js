export class SessionConfirmationPage {
  constructor(page) {
    this.page = page;
    this.url = new URL(
      "../../../10-advanced-ui-interactions/homework/pages/session-confirmation.html",
      import.meta.url
    ).href;
    this.header = this.page.locator("h1");
    this.confirmFiles = this.page.locator("#confirm-files");
    this.confirmFormat = this.page.locator("#confirm-format");
    this.confirmLevel = this.page.locator("#confirm-level");
  }

  async getHeaderText() {
    return await this.header.textContent();
  }

  async getFormat() {
    return await this.confirmFormat.textContent();
  }

  async getLevel() {
    return await this.confirmLevel.textContent();
  }

  async getFiles() {
    return await this.confirmFiles.textContent();
  }
}
