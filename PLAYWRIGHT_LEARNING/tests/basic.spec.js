// const {test, expect} = require('@playwright/test')

// test('First Test', async({browser})=>{
//     const context = await browser.newContext()
//     const page = await context.newPage()
//     await page.goto('https://playwright.dev/', {waitUntil: 'load'});

// },10000);


// //How to get the title and verify with assertion

// test('Gate the title', async ({page})=>{
//     await page.goto('https://dark-tech.vercel.app', {waitUntil: 'load'})
//     let title = await page.title()
//     console.log("Page Title: ", title)
//     await expect(page).toHaveTitle("Dark-Mirror")
// }, 10000)