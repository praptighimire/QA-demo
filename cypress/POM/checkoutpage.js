class CheckoutPage{
    fillCheckoutForm(data){
        cy.get('#first-name').type(data.firstName)
        cy.get('#last-name').type(data.lastName)
        cy.get('#postal-code').type(data.postalCode)
    }

    continueCheckout(){
        cy.get('#continue').click()
    }

    finishCheckout(){
        cy.get('#finish').click()
    }
}
export default CheckoutPage