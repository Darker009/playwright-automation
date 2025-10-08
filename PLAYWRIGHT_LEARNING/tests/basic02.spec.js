const {test, expect} = require('@playwright/test')

//Verify Title
test('Verify Title', async({page})=>{
    await page.goto('https://playwright.dev/');
    let title = await page.title()
    console.log("Page Title: ", title)

    expect(title).toContain('Playwright')
});

//how to enter text in input field

test('Enter text in input field', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/')
    const userName = page.locator('#userEmail')
    const password = page.locator('#userPassword')
    await userName.fill("RahulShetty");
    await password.fill("Rahul@1234");
    await page.pause()
})


// how to click submit button
test('Click button', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/')
    const userName = page.locator('#userEmail')
    const password = page.locator('#userPassword')
    const submitButton = page.locator("[value='Login']")
    await userName.fill("RahulShetty");
    await password.fill("Rahul@1234");
    await submitButton.click();

})

//Print Error message after submission
test('Print Error msg', async ({page})=>{
     await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const userName = page.locator('#username')
    const password = page.locator('#password')
    const submitButton = page.locator('#signInBtn')
    
    await userName.fill("rahulshettyacademy");
    await password.fill(" learning");
    await submitButton.click();
    const text = await page.locator("[style*='block']").textContent()
    console.log("Text of error message : ",text)
})

//Radio button

test('Radio button', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const userName = page.locator('#username')
    const password = page.locator('#password')
    const submitButton = page.locator('#signInBtn')
    const radioButton = page.locator(".radiotextsty")
    const okButton = page.locator("#okayBtn")
    
    await userName.fill("rahulshettyacademy");
    await password.fill(" learning");
    await radioButton.last().click();
    await okButton.click();
    await submitButton.click();
    const text = await page.locator("[style*='block']").textContent()
    console.log("Text of error message : ",text)
})

//how to select dropdown and checkbox
test.only('Handling Static Dropdown', async ({page})=>{
await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const userName = page.locator('#username')
    const password = page.locator('#password')
    const submitButton = page.locator('#signInBtn')
    const radioButton = page.locator(".radiotextsty")
    const okButton = page.locator("#okayBtn")
    const dropDown = page.locator("select.form-control")
    
    await userName.fill("rahulshettyacademy");
    await password.fill("learning");
    await radioButton.last().click();
    await okButton.click();
    await dropDown.selectOption("Consultant")

    //handle checkbox
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await submitButton.click();
    //const text = await page.locator("[style*='block']").textContent()
    //console.log("Text of error message : ",text)

})