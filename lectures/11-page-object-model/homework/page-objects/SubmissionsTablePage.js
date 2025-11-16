export class SubmissionsTablePage {
  constructor(page) {
    this.page = page;

    this.url = new URL(
      "../../../10-advanced-ui-interactions/homework/pages/table-page.html",
      import.meta.url
    ).href;

    this.rows = page.locator("tbody > tr");
    this.headers = page.locator("thead th");
    this.totalCount = page.locator("#total-count");
  }

  async navigate() {
    await this.page.goto(this.url);
  }

  async getRowCount() {
    return await this.rows.count();
  }

  async getHeaderTexts() {
    return (await this.headers.allTextContents()).map((t) => t.trim());
  }

  getRowBySpeaker(name) {
    return this.page.locator("tbody tr", { hasText: name });
  }

  getStatusCell(name) {
    const row = this.getRowBySpeaker(name);
    return row.locator('[data-col="status"]');
  }

  getApproveButton(row) {
    return row.locator('button:has-text("Approve")');
  }

  getDeclineButton(row) {
    return row.locator('button:has-text("Decline")');
  }

  async approve(name) {
    const row = this.getRowBySpeaker(name);
    await this.getApproveButton(row).click();
  }

  async decline(name) {
    const row = this.getRowBySpeaker(name);
    await this.getDeclineButton(row).click();
  }
}
