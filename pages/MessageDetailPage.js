export class MessageDetailPage {
  constructor(page) {
    this.page = page;

    this.backButton = page.locator('a[href="/message"]').first();
    this.dataTab = page.getByRole('link', { name: 'Data' }).or(page.getByRole('tab', { name: 'Data' }));
    this.headerDetailsTab = page.getByRole('link', { name: 'Header Details' }).or(page.getByRole('tab', { name: 'Header Details' }));
    this.attachmentsTab = page.getByRole('link', { name: 'Attachments' }).or(page.getByRole('tab', { name: 'Attachments' }));

    this.optionsButton = page.getByRole('button', { name: 'Options' });
    this.bypassProcessingItem = page.getByRole('button', { name: 'Bypass processing' });
    this.replayProcessingItem = page.getByRole('button', { name: 'Replay processing' });
  }

  async openOptions() {
    await this.optionsButton.click();
  }
}
