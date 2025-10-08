const { test, expect } = require('@playwright/test');

//display all navigation lables
test('Navigation Lables', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com");
  // Validate title of the page
  const t = page.locator("#header-inner .title");
  const actualTitle = await t.textContent();
  const expectedTitle = 'Automation Testing Practice';
  expect(actualTitle.trim()).toBe(expectedTitle.trim()); 

  console.log("Pring all Navbar");

  const navLocator = page.locator("div#PageList2 ul li");

  const titles = await navLocator.locator("a[href*='https']").allTextContents();

  for(let i=0;i<titles.length; i++){
    console.log(titles[i]);
  }
  

  console.log("Fill All information");
  const name = "Sangri";
  const email = "sangri@gmail.com";
  const phoneNumber = "8010091134";
  const address = "at/post: Tungat";

  //locators
  const fillUsername = page.getByPlaceholder("Enter Name");
  await fillUsername.fill(name);

  const fillEmail = page.getByRole('textbox', {name: 'Enter EMail'});
  await fillEmail.fill(email);

  const inputNumber = page.locator("input[type='text']#phone");
  await inputNumber.fill(phoneNumber);
  
  const inpAdd = await page.getByLabel('Address:').fill(address);

  await page.getByText('Male',{exact:true}).click();

  //select dynamically 
  const days = ["Sunday", "Friday", "Thursday"];

  for(let day of days){
      await page.getByLabel(day).click();
  }

  await page.locator('#country').selectOption('India');

  await page.selectOption('#colors',{value: 'green'});

  await page.selectOption('#animals', {value: 'elephant'});
  
  //Date Picker
  await page.locator("#datepicker").click();
  const day = '1';
  const month = '1';
  const year = '2025';
  const prev = page.locator("#ui-datepicker-div [data-handler='prev']");
  const actualMonth = page.locator(".ui-datepicker-title .ui-datepicker-month");

  while(true){
    await prev.click();
  }


})