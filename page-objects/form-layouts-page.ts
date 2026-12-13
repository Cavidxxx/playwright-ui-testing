import { Page } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class FormLayoutsPage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }
    @step
    async submitUsingTheGridForm(email: string, password: string, optionText: string) {

        const UsingTheGridForm = this.page.locator('nb-card', { hasText: 'Using the Grid' })
        await UsingTheGridForm.getByRole('textbox', { name: 'Email' }).fill(email)
        await UsingTheGridForm.getByRole('textbox', { name: 'Password' }).fill(password)
        await UsingTheGridForm.getByLabel(optionText).check({ force: true })
        await UsingTheGridForm.getByRole('button', { name: 'Sign in' }).click()



    }



    /**
     * This method submits inline form with user full name , email and remember me checkbox can be selected.
     * @param fullName  - valid test user full name ( first and last name )
     * @param email - valid test user email
     * @param rememberMeCheckBox - pass `true` to select Remember Me checkbox.
     */
    @step
    async submitInlineForm(fullName: string, email: string, rememberMeCheckBox: boolean) {
        const inlineForm = this.page.locator('nb-card', { hasText: 'inline Form' })
        await inlineForm.getByRole('textbox', { name: 'Jane Doe' }).fill(fullName)
        await inlineForm.getByRole('textbox', { name: 'Email' }).fill(email)
        if (rememberMeCheckBox) {
            await inlineForm.getByRole('checkbox').check({ force: true })
        }
        await inlineForm.getByRole('button', { name: 'Submit' }).click()

    }

}