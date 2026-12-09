const {
    Before,
    After,
    Status,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

setDefaultTimeout(60000);

// Screenshot folder
const screenshotDir = path.join(
    __dirname,
    '../../screenshots'
);

fs.mkdirSync(screenshotDir, {
    recursive: true
});

// Execute before every scenario
Before(async function () {

    this.browser = await chromium.launch({
        headless: !!process.env.CI,
        slowMo: process.env.CI ? 0 : 500
    });

    this.context = await this.browser.newContext({
        viewport: {
            width: 1280,
            height: 900
        }
    });

    this.page = await this.context.newPage();

    console.log('Browser launched successfully');
});

// Execute after every scenario
After(async function (scenario) {

    try {

        if (this.page && !this.page.isClosed()) {

            const scenarioName = scenario.pickle.name
                .replace(/[^a-zA-Z0-9]/g, '-');

            const status =
                scenario.result?.status === Status.PASSED
                    ? 'PASSED'
                    : 'NOT-PASSED';

            const screenshotPath = path.join(
                screenshotDir,
                `Q3-${scenarioName}-${status}-${Date.now()}.png`
            );

            const screenshot = await this.page.screenshot({
                path: screenshotPath,
                fullPage: true
            });

            await this.attach(
                screenshot,
                'image/png'
            );

            console.log('Screenshot captured');
            console.log('Scenario status:', status);
        }

    } finally {

        if (this.browser) {
            await this.browser.close();
        }

        console.log('Browser closed successfully');
    }
});