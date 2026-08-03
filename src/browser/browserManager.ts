import { chromium, Browser, BrowserContext, Page } from "playwright";

export class BrowserManager {

    private browser: Browser | null = null;

    private context: BrowserContext | null = null;

    private page: Page | null = null;

    /**
 * Returns a Playwright page.
 * If browser/context/page doesn't exist, it creates them.
 */
    async getPage(): Promise<Page> {
        // Launch browser if not already running
        if (!this.browser) {
            console.log("🚀 Launching Chromium browser...");

            this.browser = await chromium.launch({
                channel: "msedge", // Use Chrome channel for better compatibility
                headless: false, // Keep browser visible for demo
            });
        }

        // Create browser context if needed
        if (!this.context) {
            console.log("📂 Creating browser context...");

            this.context = await this.browser.newContext();
        }

        // Create page if needed
        if (!this.page) {
            console.log("📄 Creating new page...");

            this.page = await this.context.newPage();
        }

        return this.page;
    }

    /**
     * Close browser and clean up resources
     */
    async closeBrowser(): Promise<void> {
        if (this.browser) {
            console.log("🛑 Closing browser...");

            await this.browser.close();

            this.browser = null;
            this.context = null;
            this.page = null;
        }
    }

}
export default new BrowserManager();