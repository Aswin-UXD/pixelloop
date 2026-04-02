const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const path = require('path');

describe('Pixelloop Website Tests', () => {
  let driver;

  beforeAll(async () => {
    try {
      // Set up Chrome options
      const options = new chrome.Options();
      options.addArguments('--headless');
      options.addArguments('--no-sandbox');
      options.addArguments('--disable-dev-shm-usage');
      options.addArguments('--disable-gpu');
      options.addArguments('--window-size=1920,1080');

      // Set ChromeDriver path explicitly
      const chromeDriverPath = path.join(__dirname, '..', 'node_modules', '.bin', 'chromedriver');
      process.env.CHROMEDRIVER_PATH = chromeDriverPath;

      console.log('Setting up WebDriver...');
      console.log('ChromeDriver path:', chromeDriverPath);

      driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();
      console.log('WebDriver setup complete');
    } catch (error) {
      console.error('Failed to setup WebDriver:', error);
      throw error;
    }
  }, 30000);

  afterAll(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  test('Basic connection test', async () => {
    console.log('Running basic connection test...');
    await driver.get('http://localhost:3000');
    const title = await driver.getTitle();
    console.log('Page title:', title);
    expect(title).toContain('Pixelloop');
  }, 30000);
});