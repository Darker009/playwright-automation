/*Automate the following flow:
Open the ixigo homepage
Navigate to the Trains section
In the From field, enter "Chennai"
In the To field, enter "Coimbatore"
Select a travel date (any available date)
Click the Search Trains button
Validate that you are navigated to the results page
Assert that train results are visible
Extract the names of the first 5 trains listed
Validate that the source and destination are correctly shown
Take a screenshot of the results page 
*/

const {test, expect} = require("@playwright/test")
test('ixigo', async({page})=>{

    await page.goto("https://www.ixigo.com");
    

})