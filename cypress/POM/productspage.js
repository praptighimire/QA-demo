class ProductsPage{
    addTshirtToCart(){
    cy.get('#add-to-cart-sauce-labs-bolt-t-shirt').should('exist').and('be.visible').click()
    }
    
    verifyCartCount(count){
        cy.get('[data-test="shopping-cart-badge"]').should('exist').and('have.text', count)
    }

    goToCart(){
        cy.get('[data-test="shopping-cart-link"]').click()
    }
    
}

export default ProductsPage