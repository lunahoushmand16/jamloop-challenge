import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CampaignListPage } from '../pages/CampaignListPage';
import { CampaignFormPage } from '../pages/CampaignFormPage';

test.describe('Campaign Management', () => {
  let campaignList: CampaignListPage;
  let campaignForm: CampaignFormPage;

  // Login and initialize Page Objects
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    campaignList = new CampaignListPage(page);
    campaignForm = new CampaignFormPage(page);

    await loginPage.goto();
    await loginPage.login('1@test.com', 'Test123');
    await expect(page).toHaveURL('/customer/campaigns');
  });

  // Create a unique campaign for each test
  async function createCampaign(): Promise<string> {
    const name = `QA Campaign ${crypto.randomUUID().slice(0, 6)}`;

    await campaignList.createCampaign();
    await campaignForm.fillBasicInfo(name, '1000');

    await campaignForm.selectPublishers(['Hulu', 'Fox News']);
    await campaignForm.selectDevices(['CTV', 'Mobile Device']);
    await campaignForm.selectGender('Male');
    await campaignForm.selectAges(['20 yrs - 35 yrs']);

    await campaignForm.fillGeography(
      'United States',
      'California',
      'Costa Mesa',
      '92626'
    );

    await campaignForm.createCampaign();

    return name;
  }

  // TC-05: Create a valid campaign
  test('TC-05 - Create a valid campaign', async ({ page }) => {
    const name = await createCampaign();

    await expect(page).toHaveURL('/customer/campaigns');
    await expect(campaignList.getCampaignRow(name)).toBeVisible();
  });

  // TC-06: Edit an existing campaign
  test('TC-06 - Edit an existing campaign', async ({ page }) => {
    const name = await createCampaign();
    const updatedName = `${name} Updated`;

    await campaignList.editCampaign(name);
    await campaignForm.nameInput.fill(updatedName);
    await campaignForm.saveCampaign();

    await expect(page).toHaveURL('/customer/campaigns');
    await expect(campaignList.getCampaignRow(updatedName)).toBeVisible();
    await expect(campaignList.getCampaignRow(name)).toHaveCount(0);
  });

  // TC-07: Verify saved campaign data
  test('TC-07 - Verify campaign data persistence', async ({ page }) => {
    const name = await createCampaign();

    await expect(campaignList.getCampaignRow(name)).toBeVisible();

    await page.reload();

    const row = campaignList.getCampaignRow(name);

    await expect(row).toBeVisible();
    await expect(row).toContainText('United States');
    await expect(row).toContainText('Hulu');
    await expect(row).toContainText('Fox News');
    await expect(row).toContainText('CTV');
    await expect(row).toContainText('Mobile Device');
  });
});