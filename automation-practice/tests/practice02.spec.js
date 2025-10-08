const {test, expect} = require('@playwright/test');
const fs = require('fs');
const { domainToASCII } = require('url');
const XLSX = require('xlsx');


test('Login with wrong info', async({page})=>{

    await page.goto("https://www.rediff.com/");

    const emailInput = 'darker@gmail.com';
    const passInput = 'Darker@123';

    await page.locator("p a[href*='login.cgi']").click();

    const SignINValidation = await page.locator("div.signin-header h2").textContent();

    console.log(SignINValidation);
    expect(SignINValidation).toBe("Sign in");


    await page.locator("input[id='login1']").click();

    await page.locator("input[id='login1']").fill(emailInput);

    await page.locator("input[name*='passwd']").fill(passInput);

    await page.locator("button[type*=submit]").click();

    const errorMessage = await page.locator("div.errmsgAlrt span").textContent();

    expect(errorMessage).toBe("Wrong username and password combination.");

    console.log(errorMessage);

})

test('Click on button without filling info', async({page})=>{
    await page.goto("https://www.rediff.com/");
    await page.locator("p a[href*='login.cgi']").click();
    page.on('dialog', dialog=>
        {
            console.log(dialog.message());
            
            dialog.accept()
        });
    await page.locator("button[type*=submit]").click();
})

test('Print all guru info', async({page})=>{
    await page.goto("https://www.rediff.com/");

    await page.locator("div.toplinks a[href*='gurus']").click();

    await page.waitForSelector("#guru_slider li:not(.last)");

    const Items = page.locator('#guru_slider li:not(.last)');

    const rows = [["Name", "Title", "Type"]];
    const count = await Items.count();
    for(let i=0; i<count; i++){
        const it = Items.nth(i);

        const name = await it.locator('img').getAttribute('alt');
        const title = await it.locator('span i').getAttribute('title');
        const xpert = await it.locator('.second').evaluate(el => el.childNodes[2].textContent.trim());
        console.log("Name :",name,"\nTitle : ", title,"\nXpert : ",xpert);
        console.log("-------------------------------");
        rows.push([name,title, xpert]);        
        
    }

    const sheet = XLSX.utils.aoa_to_sheet(rows);

    const book = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(book, sheet,"Data From Reddif");
    XLSX.writeFile(book,"darker.xlsx");
    

})

test('Read Data from Excel', async ({page})=>{
    
    const workbook = XLSX.readFile('darker.xlsx');

    const sheet = workbook.Sheets["Data From Reddif"];

    const data = XLSX.utils.sheet_to_json(sheet);

    data.forEach( d => {
        const name = d.Name ;
        const title = d.Title ;
        const type = d.Type;

        console.log(name,"    ", title, "    ", type);
    })    
});