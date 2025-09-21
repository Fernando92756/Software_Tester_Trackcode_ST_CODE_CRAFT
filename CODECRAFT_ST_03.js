describe('Automated Login Tests for Sauce Demo', () => {
  const url = 'https://www.saucedemo.com';

  beforeEach(() => {
    cy.visit(url);
  });

  it('Positive test: should login with valid credentials', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Verifica se redirecionou para a página de produtos
    cy.url().should('include', '/inventory.html');
    cy.contains('Products').should('be.visible');
  });

  it('Negative test: login fails with invalid password', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('wrong_password');
    cy.get('[data-test="login-button"]').click();

    // Verifica mensagem de erro
    cy.get('[data-test="error"]').should('contain.text', 'Username and password do not match');
  });

  it('Negative test: login fails with empty username', () => {
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('contain.text', 'Username is required');
  });

  it('Negative test: login fails with empty password', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('contain.text', 'Password is required');
  });

  it('Negative test: login fails with empty username and password', () => {
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('contain.text', 'Username is required');
  });
});
