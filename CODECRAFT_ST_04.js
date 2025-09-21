require('dotenv').config();
const { Builder, By, until } = require('selenium-webdriver');

const USERNAME = process.env.BROWSERSTACK_USERNAME;
const ACCESS_KEY = process.env.BROWSERSTACK_ACCESS_KEY;
const URL = 'https://www.saucedemo.com';

const browsers = [
  { browserName: 'Chrome', os: 'Windows', os_version: '10' },
  { browserName: 'Firefox', os: 'Windows', os_version: '10' },
  { browserName: 'Safari', os: 'OS X', os_version: 'Catalina' },
  { browserName: 'Edge', os: 'Windows', os_version: '10' },
];

async function runTest(config) {
  let driver;
  try {
    const capabilities = {
      'browserName': config.browserName,
      'os': config.os,
      'os_version': config.os_version,
      'browserstack.user': USERNAME,
      'browserstack.key': ACCESS_KEY,
      'name': `Login Test on ${config.browserName} ${config.os} ${config.os_version}`,
      'build': 'CODECRAFT Cross Browser Testing'
    };

    driver = await new Builder()
      .usingServer('https://hub-cloud.browserstack.com/wd/hub')
      .withCapabilities(capabilities)
      .build();

    await driver.get(URL);

    // Localizar elementos
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    // Esperar a URL da página de produtos
    await driver.wait(until.urlContains('inventory.html'), 10000);

    console.log(`SUCCESS: Login test passed on ${config.browserName}`);

    // Logout para próximo teste (opcional)
    // ... código logout se necessário

  } catch (err) {
    console.error(`FAIL: Test failed on ${config.browserName}`, err);
  } finally {
    if (driver) {
      await driver.quit();
    }
  }
}

// Executa testes sequencialmente
async function main() {
  for (let config of browsers) {
    await runTest(config);
  }
}

main();
