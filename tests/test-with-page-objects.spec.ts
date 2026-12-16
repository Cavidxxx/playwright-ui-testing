import { test } from '../fixture'
import { PageManager } from '../page-objects/page-manager'
import { faker } from '@faker-js/faker'



test('Navigate to form layouts page', { tag: '@smoke' }, async ({ pom }) => {
   await pom.navigateTo.formLayoutsPage()
   await pom.navigateTo.datepickerPage()
   await pom.navigateTo.toasterPage()
   await pom.navigateTo.smartTablePage()
})

test('Parametrized page object methods', async ({ pom }) => {
   const randomFullName = faker.person.fullName()
   const randomEmail = faker.internet.email({ provider: 'test.com' })
   await pom.navigateTo.formLayoutsPage()
   await pom.formLayoutsPage.submitUsingTheGridForm(process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!, 'Option 1 ')
   // await page.waitForTimeout((500))
   // await page.screenshot({ path: 'screenshots/ formLayoutsPage.png' })
   // const formLayoutsPageBuffer = await page.screenshot()
   // console.log(formLayoutsPageBuffer.toString('base64'))
   await pom.formLayoutsPage.submitInlineForm(randomFullName, randomEmail, false)
   // await page.locator('nb-card', { hasText: 'inline Form' }).screenshot({ path: 'screenshots/ InlineForm.png' })
   await pom.navigateTo.datepickerPage()
   await pom.datepickerPage.selectCommonDatepickerDateFromToday(5)
   await pom.datepickerPage.selectDatePickerFromRangeFromToday(4, 10)
   await pom.navigateTo.smartTablePage()


})