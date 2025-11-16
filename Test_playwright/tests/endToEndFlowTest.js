import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { ProductAndCartPage } from '../pages/ProductAndCartPage';


test('Login with valid credentials and adding product to cart', async ({page}) => {
    // login to the application
    const loginPage = new LoginPage(page)
    await loginPage.navigateToLoginPage()
    await loginPage.login('standard_user','secret_sauce')
    
    // assertion to verify successful login
    expect(await page.url()).toBe('https://www.saucedemo.com/inventory.html')

    // add product to cart
    const productAndCartPage = new ProductAndCartPage(page)
    await productAndCartPage.addProductToCart()
    await productAndCartPage.navigateToCart()
    
    // assertion to verify product is added to cart
    const cartItemName = await productAndCartPage.getCartItemName()
    expect(cartItemName).toBe(productAndCartPage.assetName)

    // log out from the application
    await productAndCartPage.logOut()

    // assertion to verify successful logout
    expect(await page.url()).toBe('https://www.saucedemo.com/')
    
})