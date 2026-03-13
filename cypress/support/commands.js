// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('login', (username, password) => {
    cy.get('#user-name').type(username)
    cy.get('#password').type(password)
    cy.get('#login-button').click()
})
Cypress.Commands.add('assertForm', (data) => {
    cy.get('#first-name').should('have.value', data.firstName)
    cy.get('#last-name').should('have.value', data.lastName)
    cy.get('#postal-code').should('have.value', data.postalCode)
})
Cypress.Commands.add('assertCheckoutComplete', () => {
    cy.get('.complete-header').should('be.visible').and('contain.text', 'Thank you')
})




Cypress.Commands.add('loginCommand', (username,password)=>{
    cy.get('#user-name').type(username)
    cy.get('#password').type(password)
    cy.get('#login-btn').click()

})