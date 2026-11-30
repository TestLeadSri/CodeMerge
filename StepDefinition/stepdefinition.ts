import { Given, When, Then, setDefaultTimeout, After } from "@cucumber/cucumber";
import { Browser, firefox, Page } from "playwright";

setDefaultTimeout(15000);

let browser: Browser;
let page: Page;

Given('open the firefox browser', async () => {
    browser = await firefox.launch({ headless: true });
    page = await browser.newPage();
});

Given('Navigate to the url', async () => {
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
});

When('Enter the username {string}', async (Username: string) => {
    await page.locator("[name='txtUserName']").fill(Username);
});

When('Enter the Password {string}', async (Password: string) => {
    await page.locator("[name='txtPassword']").fill(Password);
});

When('click on login', async () => {
    await page.locator("//input[@name='Submit']").click();
});

Then('Verify Welcome Page', async () => {
    let text: string | null = await page.locator("xpath=//li[text()='Welcome srilatha']").textContent();

    console.log("text :" + text);

    if (text == "Welcome srilatha") {
        console.log("Welcome page verified successfully -- TestPassed");
    } else {
        throw new Error("Welcome page not verified successfully -- TestFailed");
    }
});

When('Click on logout', async () => {
    await page.locator("xpath=/html/body/div[3]/ul/li[3]/a").click();
});

After(async () => {
    if (browser) {
        await browser.close();
    }
});