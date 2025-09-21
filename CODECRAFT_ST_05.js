describe('E-Commerce Checkout Flow Automation', () => {
  const baseUrl = 'http://www.automationpractice.pl';

  before(() => {
    cy.visit(baseUrl);
  });

  it('Add product to the cart', () => {
    cy.visit(baseUrl + '/index.php');
    // Seleciona primeiro produto e adiciona ao carrinho
    cy.get('.product-container').first().trigger('mouseover');
    cy.contains('Add to cart').first().click();

    // Validar modal de confirmação
    cy.get('#layer_cart').should('be.visible');
    cy.get('.layer_cart_product h2').should('contain.text', 'Product successfully added to your shopping cart');
    cy.get('.cross').click();
  });

  it('Proceed to checkout and fill form', () => {
    cy.get('.shopping_cart a').click();
    cy.get('.cart_navigation a.standard-checkout').click();

    // Login obrigatório (criar usuário antes ou usar guest)
    cy.get('#email').type('testuser@example.com');
    cy.get('#passwd').type('password123');
    cy.get('#SubmitLogin').click();

    // Página de endereço
    cy.get('button[name=processAddress]').click();

    // Página de envio
    cy.get('#cgv').check();
    cy.get('button[name=processCarrier]').click();

    // Página de pagamento
    cy.get('.bankwire').click();

    // Confirmar ordem
    cy.get('#cart_navigation button').click();
  });

  it('Verify success message', () => {
    cy.get('.cheque-indent strong').should('contain.text', 'Your order on My Store is complete.');
  });
});
