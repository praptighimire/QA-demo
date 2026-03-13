describe('Automation Exercise - Category Navigation', () => {
  it('Navigates to Men > T-Shirts category', () => {
    cy.visit('https://automationexercise.com')
    cy.contains('Products').click()
    cy.url().should('include', '/products')
    cy.get('#accordian').contains('Men').click()
    cy.get('#Men').contains('Tshirts').click()
    cy.contains('Men - Tshirts Products').should('be.visible')
  })
})
