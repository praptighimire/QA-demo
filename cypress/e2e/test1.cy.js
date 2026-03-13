describe('Google Search Test', () => {

  it('Searches for Cypress testing', () => {
    cy.visit('https://www.google.com')

    cy.get('textarea[name="q"]')
      .type('Cypress testing{enter}')

    cy.url().should('include', 'search')

    cy.contains('Cypress')
      .should('be.visible')
  })

})
