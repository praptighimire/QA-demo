import LoginPage from '../POM/loginpage'

const loginPage = new LoginPage()

describe('test login', () =>{
    beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
    })
    it('Login with valid credentials', ()=>{
        cy.fixture('users').then((data) =>{
            loginPage.login(data.validUser.username, data.validUser.password)
        })
        cy.contains('Dashboard').should('be.visible')
    })
    it('Login with invalid credentials', ()=>{
        cy.fixture('users').then((data)=>{
            loginPage.login(data.invalidUser.username, data.invalidUser.password)

        })
        cy.contains('Invalid credentials').should('be.visibile')

    })
    it('Login using custom command', ()=>{

cy.fixture('users').then((data)=>{

cy.loginCommand(data.validUser.email,data.validUser.password)

})

cy.contains('Dashboard').should('be.visible')

})

})
