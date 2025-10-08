const { test, expect } = require('@playwright/test');


test('First Test', async ({ page }) => {
    await page.goto("https://www.makemytrip.com/");

    await page.locator("span.commonModal__close").click();

    await page.locator("span.styles__Close-sc-1bytt3z-0").click();

    await page.locator(".searchCity").click();

    await page.locator("input[placeholder='From']").click();

    await page.locator("input[placeholder='From']").pressSequentially("Chennai", { delay: 150 });
    // await page.keyboard.press("Enter");

    // await page.waitForSelector("ul.react-autosuggest__suggestions-list li");


    // const suggestion = page.locator("ul.react-autosuggest__suggestions-list li");    

    // await expect(suggestion).toBeVisible({timeout: 3000});

    // const s =  suggestion.filter({hasText: 'Chennai'});
    // await expect(s).toBeVisible();

    // await suggestion.locator("#react-autowhatever-1-section-0-item-0 .flexOne").first().click();

    const suggestions = page.locator('ul.react-autosuggest__suggestions-list li');
    await expect(page.locator('ul.react-autosuggest__suggestions-list li').first()).toBeVisible({ timeout: 5000 });

    const chennaiSuggestion = suggestions.filter({ hasText: 'Chennai' });


    await chennaiSuggestion.first().click();

    await page.locator("p[data-cy='submit'] a").click();
    await page.pause();

    //await page.reload();
    //await page.locator("span[data-testid='coachmark-overlay-button']").click();




})