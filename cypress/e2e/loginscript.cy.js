describe('Automation Exercise - Login', () => {
  it('Logs in with valid credentials', () => {
    cy.visit('https://automationexercise.com')
    cy.contains('Signup / Login').click()
    cy.contains('Login to your account').should('be.visible')
    cy.get('input[data-qa="login-email"]').type('prapti@gmail.com')
    cy.get('input[data-qa="login-password"]').type('pg123')
    cy.get('button[data-qa="login-button"]').click()
  })
})
