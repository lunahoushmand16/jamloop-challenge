import type { Page, Locator } from '@playwright/test';

export class CampaignListPage {
  readonly page: Page;
  readonly createCampaignButton: Locator;
  readonly campaignTable: Locator;

  constructor(page: Page) {
    this.page = page;

    this.createCampaignButton = page.getByRole('button', {
      name: 'Create Campaign',
      exact: true,
    });

    this.campaignTable = page.getByRole('table');
  }

  // Navigate to the campaign list
  async goto(): Promise<void> {
    await this.page.goto('/customer/campaigns');
  }

  // Open the Create Campaign form
  async createCampaign(): Promise<void> {
    await this.createCampaignButton.click();
  }

  // Locate a campaign row by its name
  getCampaignRow(name: string): Locator {
    return this.campaignTable.getByRole('row').filter({
      has: this.page.getByRole('link', { name, exact: true }),
    });
  }

  // Open an existing campaign for editing
  async editCampaign(name: string): Promise<void> {
    await this.getCampaignRow(name)
      .getByRole('link', { name, exact: true })
      .click();
  }
}