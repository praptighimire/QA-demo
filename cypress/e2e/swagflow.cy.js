// describe("Login to Checkout Flow Test", () => {
//     it("Flow Test", () => {
//         cy.visit('/')
//         cy.login('standard_user', 'secret_sauce')
        
//         cy.url().should('include', 'inventory') //assertion
//         cy.get('#add-to-cart-sauce-labs-bolt-t-shirt').should('exist').and('be.visible').click()
//         cy.get('[data-test="shopping-cart-badge"]').should('exist').and('have.text','1') //assertion
//         cy.get('[data-test="shopping-cart-link"]').click()
//         cy.url().should('include', 'cart')//assertion
//         cy.get('#checkout').should('be.visible').and('not.be.disabled').click()
//         cy.fixture('patientinformation').then((data) => {
//             cy.get('#first-name').type(data.firstName)
//             cy.get('#last-name').type(data.lastName)
//             cy.get('#postal-code').type(data.postalCode)

//             cy.assertForm(data) //dynamic assertion
//         })
//         cy.get('#continue').click()
//         cy.get('#finish').click()
//         cy.assertCheckoutComplete() //dynamic assertion

//         cy.get('#back-to-products').click()
//         cy.url().should('include', 'inventory')
//     });
// });
import CartPage from '../POM/cartpage'
import CheckoutPage from '../POM/checkoutpage'
import ProductsPage from '../POM/productspage'
import CheckoutCompletePage from '../POM/checkoutcompletepage'
describe("Login to Checkout Flow Test", () => {

    const cartPage = new CartPage()
    const checkoutPage = new CheckoutPage()
    const productsPage = new ProductsPage()
    const checkoutCompletePage = new CheckoutCompletePage()

    it("Flow Test", () => {
        cy.visit('/')
        cy.login('standard_user', 'secret_sauce')
        
        cy.url().should('include', 'inventory') //assertion
        productsPage.addTshirtToCart()
        productsPage.verifyCartCount('1')
        productsPage.goToCart()

        cy.url().should('include', 'cart')//assertion

        cartPage.clickCheckout()
        
        cy.fixture('patientinformation').then((data) => {
            checkoutPage.fillCheckoutForm(data)

            cy.assertForm(data) //dynamic assertion
        })

        checkoutPage.continueCheckout()
        checkoutPage.finishCheckout()
        cy.assertCheckoutComplete() //dynamic assertion

        checkoutCompletePage.backToProducts()
        cy.url().should('include', 'inventory')
    });
});
