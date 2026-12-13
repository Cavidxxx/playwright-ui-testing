import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto("/")
})

test.describe('Form Layouts Page', () => {
    test.describe.configure({ retries: 2 })


    test.beforeEach(async ({ page }) => {

        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    test('Input fields', { tag: ['@smoke', '@fields'] }, async ({ page }, testInfo) => {
        if (testInfo.retry) {
            //clean test data
        }

        const UsingTheGridEmaiInput = page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox', { name: 'Email' })
        await UsingTheGridEmaiInput.fill('text@text.com')
        await UsingTheGridEmaiInput.clear()
        await UsingTheGridEmaiInput.pressSequentially('text2@text.com', { delay: 500 })

        //extract the value
        const inputValue = await UsingTheGridEmaiInput.inputValue()

        //assertions 
        await expect(UsingTheGridEmaiInput).toHaveValue('text2@text.com')
        await expect(UsingTheGridEmaiInput).toHaveValue(/text.com/)
    })

    test('Radio buttons', { tag: ['@smoke', '@radio'] }, async ({ page }) => {
        const UsingTheGridForm = page.locator('nb-card', { hasText: 'Using the Grid' })

        await UsingTheGridForm.getByLabel('Option 1').check({ force: true })
        await UsingTheGridForm.getByRole('radio', { name: 'Option 2' }).check({ force: true })
        // await expect(UsingTheGridForm).toHaveScreenshot({maxDiffPixels:100})

        const RadioButtonStatus = await UsingTheGridForm.getByRole('radio', { name: 'Option 2 ' }).isChecked()
        await expect(RadioButtonStatus).toBeTruthy()

        await expect(UsingTheGridForm.getByRole('radio', { name: 'Option 2 ' })).toBeChecked()
        await expect(UsingTheGridForm.getByRole('radio', { name: 'Option 1 ' })).not.toBeChecked()

    })


})


test('Checkboxes', async ({ page }) => {

    await page.getByTitle('Modal & Overlays').click()
    await page.getByText('Toastr').click()
    await page.getByRole('checkbox', { name: 'Hide on click' }).uncheck({ force: true })

    const allBoxes = page.getByRole('checkbox')
    for (const box of await allBoxes.all()) {
        await box.check({ force: true })
        await expect(box).toBeChecked()
    }

})

test('Dropdowns', async ({ page }) => {
    await page.getByTitle('Modal & Overlays').click()
    await page.getByText('Toastr').click()
    //standard dropdown

    await page.locator('.form-group', { hasText: 'Toast type:' }).getByRole('combobox').selectOption('info')
    await expect(page.getByRole('combobox')).toHaveValue('info')

    //custom dropdowns 
    await page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select').click()
    //option 1 
    //  await page.getByRole('list').getByText('bottom-left').click()
    // option 2 
    await page.locator('nb-option', { hasText: 'top-left' }).click()
    await expect(page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select')).toHaveText('top-left')
    //looping through the list
    const positionDropDownField = await page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select')
    await positionDropDownField.click()
    const allListValues = await page.locator('nb-option').allTextContents()
    for (const listValue of allListValues) {
        await page.locator('nb-option', { hasText: listValue }).click()
        await expect(positionDropDownField).toHaveText(listValue)
        await positionDropDownField.click()
    }

})

test('Tooltips', async ({ page }) => {
    await page.getByTitle('Modal & Overlays').click()
    await page.getByText('Tooltip').click()
    await page.getByRole('button', { name: 'Top' }).hover()
    await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')
})

test('Dialog boxes', async ({ page }) => {

    await page.getByTitle('Tables & Data').click()
    await page.getByText('Smart Table').click()

    page.on('dialog', dialog => {
        expect(dialog.message()).toEqual('Are you sure you want to delete?')
        dialog.accept()
    })

    await page.locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click()
    await expect(page.locator('tr', { hasText: 'mdo@gmail.com' })).not.toBeVisible()

})

test('web tables', async ({ page }) => {

    await page.getByTitle('Tables & Data').click()
    await page.getByText('Smart Table').click()

    // 1. how to select row by any visible text

    const tableRowByEmail = page.getByRole('row', { name: 'twitter@outlook.com' })

    await tableRowByEmail.locator('.nb-edit').click()
    await tableRowByEmail.getByPlaceholder('Age').fill('67')
    await tableRowByEmail.locator('.nb-checkmark').click()
    await expect(tableRowByEmail.locator('td').last()).toHaveText('67')

    //2. get row by a specific column value
    const tableRowByID = page.getByRole('row').filter({ has: page.getByRole('cell').nth(1).getByText('10') })
    await tableRowByID.locator('.nb-edit').click()
    await page.locator('tbody').getByPlaceholder('E-mail').fill('zxc@zxc.com')
    await page.locator('tbody').locator('.nb-checkmark').click()
    await expect(tableRowByID.locator('td').nth(5)).toHaveText('zxc@zxc.com')

    //3. loop through table rows 
    const ages = ['20', '30', '40', '200']
    for (let age of ages) {
        await page.getByPlaceholder('Age').fill(age)
        if (age == '200') {
            await expect(page.locator('tbody')).toContainText('No data found')
        } else {
            await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)
            const allTableRows = await page.locator('tbody tr').all()
            for (let row of allTableRows) {
                await expect(row.locator('td').last()).toHaveText(age)
            }

        }
    }

})

test('Datepicker', async ({ page }) => {

    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const calendarInputField = page.getByPlaceholder('Form Picker')
    await calendarInputField.click()

    const date = new Date();
    date.setDate(date.getDate() + 100)
    const expectedDay = date.getDate().toString()
    const expectedMonth = date.toLocaleString('En-US', { month: 'short' })
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
    const expectedYear = date.getFullYear()
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

    let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`
    while (!currentMonthAndYear?.includes(expectedMonthAndYear)) {
        await page.locator('.next-month').click()
        currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    }


    await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
    await expect(calendarInputField).toHaveValue(expectedDate)
})


test('Sliders', async ({ page }) => {
    //1. setting the atrribute values
    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await tempGauge.evaluate(element => {
        element.setAttribute('cx', '232.630')
        element.setAttribute('cy', '232.630')
    })
    await tempGauge.click()

    //2. mouse movement 
    const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger ')
    await tempBox.scrollIntoViewIfNeeded()
    const box = await tempBox.boundingBox()
    const x = box?.x! + box?.width! / 2
    const y = box?.y! + box?.height! / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 100, y)
    await page.mouse.move(x + 100, y + 100)
    await page.mouse.up()
    await expect(tempBox).toContainText('30')
})

test('iFrames', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()
    const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]')
    await frameLocator.getByRole('button', { name: 'Open Dialog with esc close' }).click()
})

test('Drag & Drop', async ({ page }) => {
    await page.getByText('Extra Components').click()
    await page.getByText('Drag & Drop').click()
    // 1. using the drag and drop method
    await page.getByText('Clean my room').dragTo(page.locator('#drop-list'))
    //2. mouse movement
    await page.getByText(' Get groceries ').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()
})