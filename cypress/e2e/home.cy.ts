declare const cy: any;

describe('Phone Store E2E', () => {
  
  beforeEach(() => {
    cy.visit('/'); 
  });

  it('повинен відображати заголовок', () => {
    cy.contains('Список телефонів');
  });

  it('повинен мати картки товарів', () => {

    cy.get('app-item-card').should('have.length.greaterThan', 0);
  });

  it('повинен переходити на сторінку додавання (або логіну)', () => {
    cy.get('.add-button').click(); 

    cy.url().should('include', '/login');
  });
});