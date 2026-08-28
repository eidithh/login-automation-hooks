const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Login Feature', function () {

    this.timeout(30000);

    let driver;

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();
    });

    it('should login successfully', async function () {

        await driver.get('https://belajar-bareng.onrender.com/');
    
        const usernameInput = await driver.findElement(
            By.css('[data-testid="username-input"]')
        );
    
        const passwordInput = await driver.findElement(
            By.css('[data-testid="password-input"]')
        );
    
        const loginButton = await driver.findElement(
            By.css('[data-testid="login-button"]')
        );
    
        await usernameInput.sendKeys('admin');
        await passwordInput.sendKeys('admin');
        await loginButton.click();
    
        const addButton = await driver.wait(
            until.elementLocated(By.css('[data-testid="add-button"]')),
            10000
        );
    
        const isDisplayed = await addButton.isDisplayed();
    
        assert.strictEqual(isDisplayed, true);
    });

    it('should show error for invalid username', async function () {

        await driver.get('https://belajar-bareng.onrender.com/');
    
        const usernameInput = await driver.findElement(
            By.css('[data-testid="username-input"]')
        );
    
        const passwordInput = await driver.findElement(
            By.css('[data-testid="password-input"]')
        );
    
        const loginButton = await driver.findElement(
            By.css('[data-testid="login-button"]')
        );
    
        await usernameInput.sendKeys('salah');
        await passwordInput.sendKeys('admin');
        await loginButton.click();
    
    
        const toastContent = await driver.wait(
            until.elementLocated(By.css('[data-testid="toast-content"]')),
            10000
        );
        
        await driver.wait(
            until.elementIsVisible(toastContent),
            10000
        );
        
        const errorMessage = await toastContent.getText();
        
        //console.log('ERROR MESSAGE:', errorMessage);
    
        assert.ok(
            errorMessage.includes('Invalid username or password!'),
            'Error message should appear for invalid username'
        );
    });

    it('should show error for invalid password', async function () {

        await driver.get('https://belajar-bareng.onrender.com/');
    
        const usernameInput = await driver.findElement(
            By.css('[data-testid="username-input"]')
        );
    
        const passwordInput = await driver.findElement(
            By.css('[data-testid="password-input"]')
        );
    
        const loginButton = await driver.findElement(
            By.css('[data-testid="login-button"]')
        );
    
        await usernameInput.sendKeys('admin');
        await passwordInput.sendKeys('salah');
        await loginButton.click();
    
        const toastContent = await driver.wait(
            until.elementLocated(By.css('[data-testid="toast-content"]')),
            10000
        );
    
        await driver.wait(
            until.elementIsVisible(toastContent),
            10000
        );
    
        const errorMessage = await toastContent.getText();
    
        assert.ok(
            errorMessage.includes('Invalid username or password!'),
            'Error message should appear for invalid password'
        );
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

});