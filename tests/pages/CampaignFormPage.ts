import type { Page, Locator } from '@playwright/test';

export class CampaignFormPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly budgetInput: Locator;
  readonly countryInput: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipCodeInput: Locator;
  readonly createButton: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.budgetInput = page.getByRole('textbox', { name: 'Budget' });
    this.countryInput = page.getByRole('textbox', { name: 'Country' });
    this.stateInput = page.getByRole('textbox', { name: 'State' });
    this.cityInput = page.getByRole('textbox', { name: 'City' });
    this.zipCodeInput = page.getByRole('textbox', { name: 'Zip Code' });

    this.createButton = page.getByRole('button', {
      name: 'Create Campaign',
      exact: true,
    });

    this.saveButton = page.getByRole('button', {
      name: 'Save Campaign',
      exact: true,
    });
  }

  // Fill basic campaign information
  async fillBasicInfo(name: string, budget: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.budgetInput.fill(budget);
  }

  // Fill geographic targeting information
  async fillGeography(
    country: string,
    state: string,
    city: string,
    zipCode: string
  ): Promise<void> {
    await this.countryInput.fill(country);
    await this.stateInput.fill(state);
    await this.cityInput.fill(city);
    await this.zipCodeInput.fill(zipCode);
  }

  // Submit a new campaign
  async createCampaign(): Promise<void> {
    await this.createButton.click();
  }

  // Save changes to an existing campaign
  async saveCampaign(): Promise<void> {
    await this.saveButton.click();
  }
  // Select multiple publishers
async selectPublishers(publishers: string[]): Promise<void> {
    await this.page.getByRole('combobox', {
      name: /^Publishers/,
    }).click();

    for (const publisher of publishers) {
      await this.page.getByRole('option', {
        name: publisher,
        exact: true,
      }).click();
    }

    await this.page.keyboard.press('Escape');
  }

  // Select multiple devices
  async selectDevices(devices: string[]): Promise<void> {
    await this.page.getByRole('combobox', {
      name: /^Devices/,
    }).click();

    for (const device of devices) {
      await this.page.getByRole('option', {
        name: device,
        exact: true,
      }).click();
    }

    await this.page.keyboard.press('Escape');
  }

  // Select gender
  async selectGender(gender: string): Promise<void> {
    await this.page.getByRole('combobox', {
      name: /^Gender/,
    }).click();

    await this.page.getByRole('option', {
      name: gender,
      exact: true,
    }).click();
  }

  // Select multiple age ranges
  async selectAges(ages: string[]): Promise<void> {
    await this.page.getByLabel('Ages', { exact: true }).click();

    for (const age of ages) {
      await this.page.getByRole('option', {
        name: age,
        exact: true,
      }).click();
    }

    await this.page.keyboard.press('Escape');
  }
  // Fill campaign start and end dates
  async fillDates(startDate: string, endDate: string): Promise<void> {
    await this.page.getByLabel('Start Date', { exact: true }).fill(startDate);
    await this.page.getByLabel('End Date', { exact: true }).fill(endDate);
  }
}