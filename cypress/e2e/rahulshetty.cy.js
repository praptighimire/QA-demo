describe('Rahul Shetty Automation Practice - All Inputs', () => {
  it('Handles all input fields and asserts them', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
    cy.get('input[value="radio1"]').check().should('be.checked')
    cy.get('#autocomplete').type('Ne')
    cy.contains('.ui-menu-item', 'Nepal').click()//select suggestion
    cy.get('#autocomplete').should('have.value','Nepal')
    cy.get('#dropdown-class-example').select('option2').should('have.value','option2')

    cy.get('#checkBoxOption1').check().should('be.checked')

    cy.get('#openwindow').click() //switch window
    cy.get('#opentab').invoke('removeAttr','target').click()//switch tab
    cy.go('back')
    //alert
    cy.get('#name').type('Hello')
    cy.get('#alertbtn').click()
    cy.on('window:alert', (text) => {
      expect(text).to.contains('Hello')
    })

    cy.get('#confirmbtn').click()
    cy.on('window:confirm', () => true)
    //table
    cy.get('.table-display').contains('WebServices / REST API Testing').should('be.visible')
  })
})
