import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CampaignListPage } from '../pages/CampaignListPage';
import { CampaignFormPage } from '../pages/CampaignFormPage';

test.describe('Form Validation', () => {
  let campaignForm: CampaignFormPage;

  // Login and open the Create Campaign form
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const campaignList = new CampaignListPage(page);
    campaignForm = new CampaignFormPage(page);

    await loginPage.goto();
    await loginPage.login('1@test.com', 'Test123');
    await expect(page).toHaveURL('/customer/campaigns');
    await campaignList.createCampaign();
    await expect(page).toHaveURL('/customer/campaigns/create');
  });

  // TC-09: Empty required fields
test('TC-09 - Required fields validation', async ({ page }) => {
    await expect(page).toHaveURL('/customer/campaigns/create');

    // Interact with the form while keeping fields empty
    await campaignForm.nameInput.click();
    await campaignForm.budgetInput.click();

    await campaignForm.createCampaign();

    // Verify all required field validation messages
    const requiredFields = [
      'Name',
      'Budget',
      'Publishers',
      'Devices',
      'Ages',
      'Country',
      'State',
      'City',
      'Zip Code',
    ];

    for (const field of requiredFields) {
      await expect(
        page.getByText(`${field} is required.`, { exact: true })
      ).toBeVisible();
    }

    // Verify submission is blocked
    await expect(page).toHaveURL('/customer/campaigns/create');
  });

  // TC-10: Whitespace-only campaign name
  test('TC-10 - Reject whitespace-only name', async ({ page }) => {
    await campaignForm.fillBasicInfo('     ', '1000');
    await campaignForm.createCampaign();

    await expect(page.getByText('Name is required')).toBeVisible();
    await expect(campaignForm.createButton).toBeVisible();
  });

  // TC-12: End date before start date
  test('TC-12 - Invalid date range', async ({ page }) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 10);

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 5);

    await campaignForm.fillBasicInfo('QA Date Test', '1000');

    await campaignForm.fillDates(
      startDate.toLocaleDateString('en-US'),
      endDate.toLocaleDateString('en-US')
    );

    await campaignForm.createCampaign();

    await expect(
      page.getByText('End date must be on or after start date')
    ).toBeVisible();

    await expect(campaignForm.createButton).toBeVisible();
  });
});