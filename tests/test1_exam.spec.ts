import {test} from '@playwright/test';
test ('Basic actions', async ({page}) => {
 await test.step("Step1" , async () => {
    await page.goto ("https://material.playwrightvn.com/")
 });
 await test.step("Step2" , async () => {
    await page.locator ("//a[text() = 'Bài học 1: Register Page (có đủ các element)']").click()
 });
 await test.step("Step3", async () => {
  await page.locator('//input[@id="username"]').fill("ThaoVu");
});
  await test.step("Step4" , async () => {
    await page.locator('//input[@id="email"]').fill ("VuThaoTester1122@gmail.com");
 });
 await test.step("Step5" , async () => {
    await page.locator('input[type="radio"][value="female"]').check();
 });
 await test.step("Step6" , async () => {
    await page.locator('input[type="checkbox"][value="reading"]').check();
 });
 await test.step("Step7" , async () => {
    await page.locator('//select[@id="interests"]').selectOption({ label: 'Music' })
 })
  await test.step("Step8" , async () => {
    await page.locator('//select[@id="country"]').selectOption({ label: 'Canada' })
 })
 await test.step("Step9", async () => {
  await page.locator('//input[@id="dob"]').fill("01/12/2000");
 })
await test.step("Step10", async () => {
  await page.locator('//input[@type="range"]').fill("2");
 })
 await test.step("Step11", async () => {
  await page.locator('//input[@type="color"]').fill("#002aff");
 })
 await test.step("Step12", async () => {
   await page.locator('//input[@id="profile"]').setInputFiles("C:/Users/LAPTOP24H/Pictures/Screenshots/Screenshot 2025-09-17 204237.png");
  })
 await test.step("Step13", async () => {
   await page.locator('//input[@id="bio"]').fill("TEST");
 })
 await test.step("Step14" , async () => {
    await page.locator('input[type="checkbox"][value="Newsletter:"]').check();
 })
 await test.step("Step15" , async () => {
    await page.locator('input[type="checkbox"][value="Enable Feature:"]').check();
 })
  await test.step("Step16" , async () => {
    await page.locator('input[id="starRatingValue"][value="2"]').check();
 })
  await test.step("Step17", async () => {
  await page.locator('//input[@id="customDate"]').fill("01/10/2025");
 })
 await test.step("Step2" , async () => {
    await page.locator('input[type="submit"]').click();

 });
})
