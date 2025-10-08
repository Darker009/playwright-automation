const { test, expect } = require('@playwright/test');

/*
test('Learn Navigation', async ({ page }) => {
    console.log("Navigating to Rahul Shetty site...");
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/", {
        timeout: 60000,
        waitUntil: 'domcontentloaded'
    });

    console.log("Going back...");
    await page.goBack();

  

    console.log("Navigating to Dark Tech...");
    await page.goto("https://dark-tech.vercel.app/", {
        timeout: 50000,
        waitUntil: 'domcontentloaded'
    });

    console.log("Going back again...");
    await page.goBack();

    console.log("Going forward again...");
    await page.goForward();

    console.log("Test completed successfully.");
});
*/

test('Element is hidden or displayed', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/",
        { timeout: 60000,
        waitUntil: 'domcontentloaded'}
    );
    await page.locator("input.radioButton").last().click();
    await page.locator("input.displayed-class").click();
    await page.locator("input.displayed-class").fill("Sudarshan");

    //it will show that element is visible or not if visible return true otherwise false
    await expect(page.locator("#displayed-text")).toBeVisible();

 

    //it will click on button which hide the element
    await page.locator("#hide-textbox").click();

    await expect(page.locator("#displayed-text")).toBeHidden();


    await page.locator("input#autocomplete").click();
    await page.locator("input#autocomplete").pressSequentially("Bra",{delay:400});
    await page.locator(".ui-menu li div").first().click();

    
    page.on('dialog', dialog => dialog.accept());
    // page.on('dialog', dialog=>dialog.dismiss());
    await page.locator("input[value=Confirm]").click();

    // How hover action perform 
    await page.locator("#mousehover").hover();
    // await page.pause();


});


