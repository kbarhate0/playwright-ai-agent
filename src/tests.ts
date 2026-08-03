import browserManager from "./browser/browserManager";

async function run() {
    try {

        const page = await browserManager.getPage();

        console.log("🌐 Opening Google...");

        await page.goto("https://www.google.com");

        await page.waitForTimeout(5000);

        console.log("✅ Test Completed");

        await page.screenshot({
            path: "screenshots/playwright-homepage.png",
            fullPage: true
        });

        console.log("Screenshot captured successfully.");

        await browserManager.closeBrowser();

    } catch (error) {

        console.error(error);

    }
}

run();