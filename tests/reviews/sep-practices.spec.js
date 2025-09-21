import { expect, test } from "@playwright/test";

test.describe("Start Application Page Test Group", () => {

    // create before Each to navigate to the Start Application page.
    test.beforeEach(async ({ page }) => {
        const code = Buffer.from(`${process.env.SEP_USERNAME}:${process.env.SEP_PASSWORD}`).toString("base64");

        await page.setExtraHTTPHeaders({'Authorization': `Basic ${code}`});
    
        await page.goto(process.env.SEP_QA_URL);

    });


  test("Verify that clicking the Terms & Conditions link opens a new Terms & Conditions tab.", async ({ page }) => {

    let windowPopupEventListener = page.waitForEvent("popup");

    let termsAndConditionsLink = page.locator("//a[text()='Terms and conditions']");

    await expect(termsAndConditionsLink).toBeEnabled();

    await termsAndConditionsLink.click();

    const newPage = await windowPopupEventListener;

    expect(await newPage.title()).toContain("Terms & Conditions");

    let termsAndConditionsTextElement = newPage.locator("//bdt[@class='question']/strong[text()='TERMS AND CONDITIONS']");

    await expect(termsAndConditionsTextElement).toBeVisible();

  });




  test("Verify that the first stepper is blue initially and changes to green once Step 1 is completed.", async ({ page }) => {
   


  });


  test("Verify that personal input fields are enabled and accept user input.", async ({ page }) => {
   


  });



});