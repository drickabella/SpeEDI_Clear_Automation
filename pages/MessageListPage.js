export class MessageListPage {
  constructor(page) {
    this.page = page;

    // Top navigation
    this.messagesNavLink = page.getByRole('link', { name: 'Messages' });
    this.usersNavLink = page.getByRole('link', { name: 'Users' });
    this.integrationsDropdown = page.locator('#integrations-dropdown');
    this.codesNavLink = page.getByRole('link', { name: 'Codes' });
    this.userMenuButton = page.locator('#dropdownUser');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });

    // Filter panel
    this.senderRefInput = page.locator('#senderRef');
    this.tswRefInput = page.locator('#tswRef');
    this.reporterCodeInput = page.locator('#reporterCode');
    this.typesSelect = page.locator('#searchTypes');
    this.otherInput = page.locator('#other');
    this.daysBackInput = page.locator('#days');
    this.searchButton = page.locator('button[type="submit"]').filter({ has: page.locator('em.fa-search') });

    // Grid
    this.grid = page.locator('.ag-root');
    this.gridRows = page.locator('.ag-center-cols-container .ag-row');
    this.selectAllCheckbox = page.locator('.ag-header-select-all input[type="checkbox"]').first();
    this.firstPageButton = page.locator('[aria-label="First Page"]');
    this.previousPageButton = page.locator('[aria-label="Previous Page"]');
    this.nextPageButton = page.locator('[aria-label="Next Page"]');
    this.lastPageButton = page.locator('[aria-label="Last Page"]');
  }

  async goto() {
    await this.page.goto('/message');
  }

  async search() {
    await this.searchButton.click();
  }

  async openRow(index = 0) {
    await this.gridRows.nth(index).click();
  }

  columnHeader(name) {
    return this.page.locator('.ag-header-cell-text').getByText(name, { exact: true });
  }

}
