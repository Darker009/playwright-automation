const { test, expect } = require('@playwright/test')


test('Login', async ({ page }) => {
    const email = 'darker@gmail.com';
    const pass = 'Darker@123';
    const productName = 'ADIDAS ORIGINAL';
    const products = page.locator(".card-body");
    const userName = page.locator("#userEmail");
    const userPass = page.locator("#userPassword");
    const subButton = page.locator("[value='Login']");
    await page.goto("https://rahulshettyacademy.com/client");

    await userName.fill(email);
    await userPass.fill(pass);
    await subButton.click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();

    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() === productName){
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink*='/dashboard/cart']").click();

    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    expect(bool).toBeTruthy();

   await page.locator("text=Checkout").click();
 
  await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
 
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    await page.locator("button[routerlink*=myorders]").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for(let i=0; i<await rows.count();i++){
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
})


























// test('Registration Page', async ({page})=>{
//     await page.goto('https://rahulshettyacademy.com/client/#/auth/register')
//     const firstName = page.locator("input#firstName");
//     const lastName = page.locator("input#lastName");
//     const emailInput = page.locator("input#userEmail");
//     const mobileNumber = page.locator("input#userMobile");
//     const selectProfession = page.locator("select.custom-select");
//     const selectGender = page.locator("[value='Male']");
//     const userPassword = page.locator("#userPassword");
//     const confirmPassword = page.locator("#confirmPassword");
//     const checkBox = page.locator("input[type='checkbox']");
//     const submit = page.locator("input[value='Register']");

//     await firstName.fill("Darker")
//     await lastName.fill("Mark42")
//     await emailInput.fill("darker@gmail.com")
//     await mobileNumber.fill("1122334455")
//     await selectProfession.selectOption("Engineer")
//     await selectGender.click()
//     await userPassword.fill("Darker@123")
//     await confirmPassword.fill("Darker@123")
//     await checkBox.click()
//     await submit.click()

// })
