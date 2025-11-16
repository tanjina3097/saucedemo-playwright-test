exports.ProductAndCartPage = class ProductAndCartPage {

    constructor(page) {
        this.page = page;
        this.assetName = 'Sauce Labs Backpack'
        this.productAddToCartButton = '#add-to-cart-sauce-labs-backpack'
        this.cartIcon = "//a[@class='shopping_cart_link']"
        this.cartItemName = '.inventory_item_name'
        this.sideBarMenuButton = '#react-burger-menu-btn'
        this.sideBar = ".bm-item-list"
        this.logOutLink = "#logout_sidebar_link"
    }

    async addProductToCart() {
        await this.page.locator(this.productAddToCartButton).click();
    }
    
    async navigateToCart() {
        await this.page.locator(this.cartIcon).click();
    }

    async getCartItemName() {
        return await this.page.locator(this.cartItemName).textContent();
    }

    async logOut() {
        await this.page.locator(this.sideBarMenuButton).click();
        await this.page.locator(this.sideBar).waitFor();
        await this.page.locator(this.logOutLink).click();
    }


}
