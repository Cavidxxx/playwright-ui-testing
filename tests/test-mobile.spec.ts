import { test } from "@playwright/test"


test('Input fields', { tag: ['@smoke', '@fields'] }, async ({ page }, testInfo) => {
      await page.goto('/')
      if (testInfo.project.name == 'mobile-test') {
            await page.locator('.sidebar-toggle').click()
      }
      await page.getByText('Forms').click()
      await page.getByText('Form Layouts').click()
      if (testInfo.project.name == 'mobile-test') {
            await page.locator('.sidebar-toggle').click()
      }
      const UsingTheGridEmaiInput = page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox', { name: 'Email' })
      await UsingTheGridEmaiInput.fill('text@text.com')

})