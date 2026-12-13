import {expect, test } from '@playwright/test'

test.beforeEach(async ({page}) =>{
    await page.goto('/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locator Syntax Rules',async ({page})=>{
 //Find by Tag
 page.locator('input')
 
 // Find by ID
page.locator('#inputEmail1')

//Find by Class
page.locator('.shape-rectangle')

//Find by Attribute
page.locator('[placeholder="Email"]')

//Find by full class value
page.locator('["class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

//find by several selectors
page.locator('#inputEmail.shape-rectangle [placeholder="Email"] [nbinput]' )

//find by Xpath (NOT RECOMMENDED)
page.locator('//*[@id="inputEmail"]')

//Find by partial Text match
page.locator(':text("Using")')

//Find by exact Text match
page.locator(':text-is("Using the Grid")')

})

test('User-Locators',async ({page})=>{
    await page.getByRole('button',{name:'Sign in'}).first().click()
    await page.getByRole('textbox',{name:'Email'}).first().fill('text@text.com')
    await page.getByLabel('Email').first().fill('text@text.com')
    await page.getByPlaceholder('Jane Doe').fill('Cavid Sultanov')
    await page.getByText('Submit').first().click()
    await page.getByTestId('inputEmail1').fill('test@test.com')
    await page.getByTitle('IoT Dashboard').click()
})

test('Locating child elements',async ({page})=>{

    await page.locator('nb-card').locator('nb-radio-group').locator(':text-is("Option 1")').click()
    await page.locator('nb-card nb-radio-group :text-is("Option 2")').click()
    await page.locator('nb-card').getByRole('button',{name:'Sign in'}).first().click()
    await page.locator('nb-card').nth(3).getByRole('button').click()
})

test('Locating Parental elements',async ({page}) =>{

     await page.locator('nb-card',{hasText : "Using the Grid"}).getByRole('button').click()
     await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('button').click()
     await page.locator('nb-card').filter({hasText:"Using the Grid"}).getByRole('button').click() 
     await page.locator('nb-card')
     .filter({has: page.locator('nb-checkbox')})
     .filter({hasText:('Sign in')})
     .getByLabel('Email').fill("zxc@zxc.com")
     await page.getByText('Using the Grid').locator('..').getByRole('button').click()
})


test('Reusing Locators',async ({page}) =>{

    const basicFormSection =  page.locator('nb-card',{hasText:"Basic form"})
    const basicFromSectionForEmail = basicFormSection.getByLabel('Email')
    await basicFromSectionForEmail.fill("zxc@zxc.com")
    await basicFormSection.getByLabel('Password').fill('148822')
    await basicFormSection.locator('nb-checkbox').click()
    await basicFormSection.getByRole('button').click()

    await expect(basicFromSectionForEmail).toHaveValue('zxc@zxc.com')

})

test('Extractig value',async ({page}) =>{
    //extracting text
const basicFormSection =  page.locator('nb-card',{hasText:"Basic form"})
const submitButtonText = await basicFormSection.getByRole('button').textContent()
expect(submitButtonText).toEqual('Submit')

//extract multiple text values
const allRadioButtons = await page.locator('nb-radio').allTextContents()

expect(allRadioButtons).toContain('Option 1')

//extracting input field values

const emailField = basicFormSection.getByRole('textbox',{name:'Email'})
await emailField.fill('test@box.com')
const emailFieldvalue = await emailField.inputValue()
console.log(emailFieldvalue)

//extract attribute value
const emailplaceholder = await emailField.getAttribute('placeholder') 
console.log(emailplaceholder)
})


test('Assertions', async({page})=> {

const basicFormSectionButton =  page.locator('nb-card',{hasText:"Basic form"}).getByRole('button')
 //Generic Assertions 

const value = 5
expect(value).toEqual(5)

const submitButtonText=await basicFormSectionButton.textContent()
expect(submitButtonText).toEqual('Submit')

//Locator Assertions

await expect(basicFormSectionButton).toHaveText('Submit')

//Soft Assertions

await expect.soft(basicFormSectionButton).toHaveText('Submit')
await basicFormSectionButton.click()
})

test('Generated test',async({page})=>{
    await page.getByRole('textbox', { name: 'Email address' }).fill('test@test.com')

})

