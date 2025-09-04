describe('Teste Saucedemo', () => {
  it('Logar', () => {
    cy.visit('https://www.saucedemo.com/?utm_source=chatgpt.com')

    cy.get('[id="user-name"]').type("standard_user")
    cy.get('[id="password"]').type("secret_sauce")
    cy.get('[id="login-button"]').click()
    cy.url().should("include", "inventory.html")
    cy.contains("Add to cart").should("be.visible")
  })

  it('Não Logar', () => {
    cy.visit('https://www.saucedemo.com/?utm_source=chatgpt.com')

    cy.get('[id="user-name"]').type("standard_userNot")
    cy.get('[id="password"]').type("secret_sauce3")
    cy.get('[id="login-button"]').click()
    cy.contains("Epic sadface: Username and password do not match any user in this service").should("be.visible")
   
  })

})