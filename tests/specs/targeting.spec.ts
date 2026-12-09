import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CampaignListPage } from '../pages/CampaignListPage';
import { CampaignFormPage } from '../pages/CampaignFormPage';

test.describe('Targeting and Navigation', () => {
  let campaignForm: CampaignFormPage;

  // Login and open the campaign form
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const campaignList = new CampaignListPage(page);
    campaignForm = new CampaignFormPage(page);

    await loginPage.goto();
    await loginPage.login('1@test.com', 'Test123');
    await expect(page).toHaveURL('/customer/campaigns');

    await campaignList.createCampaign();
    await expect(page).toHaveURL('/customer/campaigns/create');
    await expect(campaignForm.nameInput).toBeVisible();
  });

  // TC-17: Select and deselect publishers
  test('TC-17 - Publishers selection', async ({ page }) => {
    const publishers = page.getByRole('combobox', {
      name: /^Publishers/,
    });

    await campaignForm.selectPublishers(['Hulu', 'Fox News']);

    await expect(publishers).toContainText('Hulu');
    await expect(publishers).toContainText('Fox News');

    // Deselect Hulu
    await campaignForm.selectPublishers(['Hulu']);

    await expect(publishers).not.toContainText('Hulu');
    await expect(publishers).toContainText('Fox News');
  });

  // TC-18: Select and deselect devices
  test('TC-18 - Devices selection', async ({ page }) => {
    const devices = page.getByRole('combobox', {
      name: /^Devices/,
    });

    await campaignForm.selectDevices(['CTV', 'Mobile Device']);

    await expect(devices).toContainText('CTV');
    await expect(devices).toContainText('Mobile Device');

    // Deselect CTV
    await campaignForm.selectDevices(['CTV']);

    await expect(devices).not.toContainText('CTV');
    await expect(devices).toContainText('Mobile Device');
  });

  // TC-20: Verify gender selection
  test('TC-20 - Gender selection', async ({ page }) => {
    const gender = page.getByRole('combobox', {
      name: /^Gender/,
    });

    await expect(gender).toContainText('Any');

    for (const option of ['Male', 'Female', 'Any']) {
      await campaignForm.selectGender(option);
      await expect(gender).toHaveText(option);
    }
  });

  // TC-21: Navigate back to the campaign list
  test('TC-21 - Campaign navigation', async ({ page }) => {
    await page.getByRole('link', {
      name: 'Campaigns',
      exact: true,
    }).click();

    await expect(page).toHaveURL('/customer/campaigns');
    await expect(page.getByRole('table')).toBeVisible();
    await expect(page.getByRole('button', {
      name: 'Create Campaign',
      exact: true,
    })).toBeVisible();
  });
});