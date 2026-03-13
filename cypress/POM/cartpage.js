class CartPage{
    clickCheckout(){
        cy.get('#checkout').should('be.visible').and('not.be.disabled').click()
    }
}
export default CartPage