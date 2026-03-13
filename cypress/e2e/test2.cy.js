describe('Product Details Page Visit', () => {
    const name = 'Prapti'
    const email = 'prapti@gmail.com'
    it("Should open the product details page", () => {
        cy.visit('https://automationexercise.com/product_details/4')
        cy.get('#name').type(name)
        cy.get('#email').type(email)
        cy.get("#review").type("Great product!")
        // cy.get("#button-review").click()
    })
    it("Should submit the review", () => {
        cy.visit('https://automationexercise.com/product_details/4')
        cy.get("#button-review").click()
    })
})












//login
//assert
//make the login data dynamic