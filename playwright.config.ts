// Automatiske tester (B35b). Kjører mot den ferdig bygde siden (astro preview), på mobil og PC.
import { defineConfig, devices } from '@playwright/test';

const port = 4322;

export default defineConfig({
    testDir: 'tester',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? 'github' : 'list',
    use: {
        baseURL: `http://localhost:${port}/fagkroken/`,
    },
    projects: [
        { name: 'mobil', use: { ...devices['Pixel 7'] } },
        { name: 'pc', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    ],
    webServer: {
        command: `npx astro preview --port ${port}`,
        url: `http://localhost:${port}/fagkroken/`,
        reuseExistingServer: !process.env.CI,
    },
});
